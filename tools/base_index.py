"""Los nombres de fábrica del juego para la página (VER DETALLES): data/base.json (equipos, ligas,
países y estadios) y data/base_players.json (jugadores: nombre, equipo y puesto). La página los usa
para decir qué equipo cambia un paquete que solo trae su id, y "antes → ahora".

Uso: python tools/base_index.py <carpeta del juego (la que tiene data/world)>
Vuelve a correrlo cuando cambien los datos de fábrica del juego."""
import glob
import json
import os
import sys

game = sys.argv[1]
world = os.path.join(game, "data", "world")
out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
os.makedirs(out_dir, exist_ok=True)


def items(name):
    with open(os.path.join(world, name), encoding="utf-8") as handle:
        data = json.load(handle)
    return data.get("items", []) if isinstance(data, dict) else data


countries = {c["id"]: c.get("name", "") for c in items("countries.json")}
leagues = {l["id"]: [l.get("name", ""), l.get("country", "")] for l in items("leagues.json")}
stadiums = {s["id"]: [s.get("name", ""), s.get("city", "")] for s in items("stadiums.json")}
teams = {}
players = {}
for path in sorted(glob.glob(os.path.join(world, "teams", "*.json"))):
    with open(path, encoding="utf-8") as handle:
        team = json.load(handle)
    teams[team["id"]] = [team.get("name", ""), team.get("short_name", ""), team.get("country", ""), team.get("league", "")]
    for player in team.get("players", []):
        if isinstance(player, dict) and player.get("id"):
            players[player["id"]] = [player.get("name", ""), team["id"], player.get("position", "")]
free_path = os.path.join(world, "free_players.json")
if os.path.exists(free_path):
    with open(free_path, encoding="utf-8") as handle:
        free = json.load(handle)
    for player in (free.get("items", free.get("players", [])) if isinstance(free, dict) else free):
        if isinstance(player, dict) and player.get("id") and player["id"] not in players:
            players[player["id"]] = [player.get("name", ""), "", player.get("position", "")]

base = {"teams": teams, "leagues": leagues, "countries": countries, "stadiums": stadiums}
with open(os.path.join(out_dir, "base.json"), "w", encoding="utf-8", newline="\n") as handle:
    json.dump(base, handle, ensure_ascii=False, separators=(",", ":"))
with open(os.path.join(out_dir, "base_players.json"), "w", encoding="utf-8", newline="\n") as handle:
    json.dump(players, handle, ensure_ascii=False, separators=(",", ":"))
print("equipos", len(teams), "ligas", len(leagues), "países", len(countries), "estadios", len(stadiums), "jugadores", len(players))
