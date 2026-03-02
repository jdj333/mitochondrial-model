import json
import sys
import os

MODEL_PATH = "../data/mitochondrion.high_fidelity.json"
OUTPUT_PATH = "../dist/scene.render.json"

# Example: flatten cristae splines for fast rendering

def sample_spline(spline, samples=10):
    # Simple linear interpolation for demo
    pts = []
    for i in range(len(spline)-1):
        for s in range(samples):
            t = s / samples
            pt = [
                spline[i][j] * (1-t) + spline[i+1][j] * t
                for j in range(3)
            ]
            pts.append(pt)
    pts.append(spline[-1])
    return pts

def main():
    with open(MODEL_PATH) as f:
        model = json.load(f)
    scene = {"cristae_samples": []}
    for crista in model["geometry"]["cristae"]:
        samples = sample_spline(crista["spline"], samples=20)
        scene["cristae_samples"].append({"id": crista["id"], "samples": samples})
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w") as f:
        json.dump(scene, f, indent=2)
    print(f"Scene render data written to {OUTPUT_PATH}")

if __name__ == "__main__":
    main()
