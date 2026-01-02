import os
import json

directory = "./loghi"

file_names = [
    f for f in os.listdir(directory)
    if os.path.isfile(os.path.join(directory, f))
]

with open(directory + "/" + "loghi.json", "w", encoding="utf-8") as f:
    json.dump(file_names, f, indent=4, ensure_ascii=False)

print("File loghi.json creato con successo!")
