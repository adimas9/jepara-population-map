import pandas as pd
import re

df = pd.read_csv('penduduk_jepara.csv')

print("Checking data validity...")
mask = []
for idx, row in df.iterrows():
    village = str(row['village'])
    laki = str(row['laki'])
    perempuan = str(row['perempuan'])
    total = str(row['total'])
    
    # Check if all fields have numeric data with dot separator
    is_valid = (re.match(r'^\d{3}\s+[A-Z]', village) is not None and 
                re.search(r'\d{1,2}\.\d{3}', laki) is not None and 
                re.search(r'\d{1,2}\.\d{3}', perempuan) is not None and 
                re.search(r'\d{1,2}\.\d{3}', total) is not None)
    mask.append(is_valid)

df_valid = df[mask]
print(f'Valid rows with ALL numeric data (laki, perempuan, total): {len(df_valid)}')
print('\nFirst 20 valid rows:')
print(df_valid[['village', 'laki', 'perempuan', 'total', 'sub_district']].head(20))
