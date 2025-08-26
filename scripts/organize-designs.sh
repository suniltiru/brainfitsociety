#!/bin/bash

# Script to organize and rename design assets for systematic analysis
# Creates properly named copies in assets/design-analysis/

cd /var/www/html/brainfitsociety

# Create the target directory
mkdir -p assets/design-analysis

# Counter for sequential naming
counter=1

# Process the base file first
if [ -f "flow/urn_aaid_sc_US_85039a0e-22ac-445a-a710-9c790ce4c362" ]; then
    cp "flow/urn_aaid_sc_US_85039a0e-22ac-445a-a710-9c790ce4c362" "assets/design-analysis/design-$(printf "%02d" $counter).png"
    echo "Copied design-$(printf "%02d" $counter).png (Base file)"
    ((counter++))
fi

# Process numbered files in order
for i in {1..66}; do
    file="flow/urn_aaid_sc_US_85039a0e-22ac-445a-a710-9c790ce4c362($i)"
    if [ -f "$file" ]; then
        cp "$file" "assets/design-analysis/design-$(printf "%02d" $counter).png"
        echo "Copied design-$(printf "%02d" $counter).png (Original: $i)"
        ((counter++))
    fi
done

echo ""
echo "Total designs organized: $((counter-1))"
echo "All designs copied to assets/design-analysis/"
