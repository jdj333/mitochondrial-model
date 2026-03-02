import json
import sys
from jsonschema import validate, ValidationError

SCHEMA_PATH = "../data/mitochondrion.schema.json"
MODEL_PATH = "../data/mitochondrion.high_fidelity.json"

def main():
    with open(SCHEMA_PATH) as f:
        schema = json.load(f)
    with open(MODEL_PATH) as f:
        model = json.load(f)
    try:
        validate(instance=model, schema=schema)
        print("Validation successful: Model matches schema.")
    except ValidationError as e:
        print("Validation failed:")
        print(e)
        sys.exit(1)

if __name__ == "__main__":
    main()
