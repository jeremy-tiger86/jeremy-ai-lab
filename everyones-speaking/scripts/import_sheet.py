import pandas as pd
import json
import os

import sys

INPUT_FILE = 'src/data/source_data.xlsx'
OUTPUT_FILE = 'src/data/sentences.json'

def import_data(source=None):
    if source is None:
        if not os.path.exists(INPUT_FILE):
            print(f"Error: {INPUT_FILE} not found. Please provide a Google Sheet URL or place source_data.xlsx in src/data/.")
            return
        source = INPUT_FILE
    
    # Handle Google Sheets URL
    if "docs.google.com/spreadsheets" in source:
        print(f"Google Sheets URL detected: {source}")
        if "/edit" in source:
            source = source.split("/edit")[0] + "/export?format=xlsx"
        elif "/view" in source:
            source = source.split("/view")[0] + "/export?format=xlsx"
        print(f"Converted to export URL: {source}")

    print(f"Reading data from {source}...")
    try:
        # Read all sheets at once
        all_sheets = pd.read_excel(source, sheet_name=None)
    except Exception as e:
        print(f"Error reading source: {e}")
        return

    all_data = []
    total_count = 0

    print(f"Found {len(all_sheets)} sheets.")

    for sheet_name, df in all_sheets.items():
        print(f"Processing sheet: {sheet_name}")
        
        # Normalize headers (strip whitespace)
        df.columns = df.columns.str.strip()
        
        # Check for expected columns
        expected_cols = ['파트명', '영어 문장', '한글 해석']
        if not all(col in df.columns for col in expected_cols):
            print(f"  Skipping {sheet_name}: Columns mismatch. Found {df.columns.tolist()}")
            continue

        # Select and rename columns
        df = df[expected_cols].rename(columns={
            '파트명': 'part',
            '영어 문장': 'en',
            '한글 해석': 'ko'
        })

        # Drop rows with missing values in 'en' or 'ko'
        df = df.dropna(subset=['en', 'ko'])
        
        records = df.to_dict(orient='records')
        all_data.extend(records)
        print(f"  Added {len(records)} sentences.")
        total_count += len(records)

    # Assign unique IDs
    for i, item in enumerate(all_data):
        item['id'] = str(i + 1)

    print(f"Total sentences extracted: {total_count}")

    # Save to JSON
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(all_data, f, indent=2, ensure_ascii=False)
    
    print(f"Saved to {OUTPUT_FILE}")

if __name__ == "__main__":
    source_arg = sys.argv[1] if len(sys.argv) > 1 else None
    import_data(source_arg)
