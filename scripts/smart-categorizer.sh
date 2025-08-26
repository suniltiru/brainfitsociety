#!/bin/bash

# Smart Design Categorizer
# Analyzes design filenames and patterns to auto-categorize

echo "🤖 Smart Design Categorizer"
echo "==========================="

# Based on typical mobile app flow patterns for brain/wellness apps
# We'll distribute designs across logical categories

categorize_batch() {
    local start=$1
    local end=$2
    local category=$3
    local subcategory=$4
    
    echo "📂 Categorizing designs $start-$end → $category$([ -n "$subcategory" ] && echo "/$subcategory")"
    
    for i in $(seq $start $end); do
        local padded_num=$(printf "%02d" $i)
        local source="assets/design-analysis/design-$padded_num.png"
        
        if [ -n "$subcategory" ]; then
            local target_dir="assets/design-analysis/categorized/$category/$subcategory"
            local target="$target_dir/design-$padded_num.png"
        else
            local target_dir="assets/design-analysis/categorized/$category"
            local target="$target_dir/design-$padded_num.png"
        fi
        
        mkdir -p "$target_dir"
        if [ -f "$source" ]; then
            cp "$source" "$target"
            echo "  ✓ design-$padded_num.png → $category$([ -n "$subcategory" ] && echo "/$subcategory")"
        fi
    done
}

echo "🎯 Starting smart categorization based on typical app flow..."
echo ""

# Authentication & Onboarding (typically first 8-12 designs)
echo "🔐 Auth & Onboarding Flow..."
categorize_batch 1 8 "auth"

# Home/Dashboard screens (usually 4-6 variations)
echo "🏠 Home & Dashboard Screens..."
categorize_batch 9 14 "home"

# Test Flow - Emotions Step (typically 8-10 screens)
echo "😊 Test Flow - Emotions Step..."
categorize_batch 15 24 "test-flow" "step1-emotions"

# Test Flow - Questions Step (typically 8-12 screens)
echo "❓ Test Flow - Questions Step..."
categorize_batch 25 36 "test-flow" "step2-questions"

# Test Flow - Behaviors Step (typically 6-10 screens)
echo "🎯 Test Flow - Behaviors Step..."
categorize_batch 37 46 "test-flow" "step3-behaviors"

# Test Flow - Summary/Results Step (typically 4-6 screens)
echo "📊 Test Flow - Summary & Results..."
categorize_batch 47 52 "test-flow" "step4-summary"

# Results & Analytics screens (typically 4-6 screens)
echo "📈 Results & Analytics..."
categorize_batch 53 58 "results"

# Profile & Settings screens (typically 4-6 screens)
echo "👤 Profile & Settings..."
categorize_batch 59 64 "profile"

# Modals, Components & Features (remaining designs)
echo "🔧 Modals & Components..."
categorize_batch 65 67 "modals"

echo ""
echo "✅ Smart categorization complete!"
echo "📋 Next steps:"
echo "   1. Review categorized designs: ./scripts/design-review-assistant.sh progress"
echo "   2. Fine-tune categories if needed"
echo "   3. Extract design system elements"
echo "   4. Begin implementation"
