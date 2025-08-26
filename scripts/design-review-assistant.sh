#!/bin/bash

# Design Review Assistant Script
# Helps with systematic review and categorization process

echo "🎨 Design Review Assistant"
echo "=========================="
echo ""

# Function to display current design
show_design() {
    local design_num=$1
    local padded_num=$(printf "%02d" $design_num)
    local file="assets/design-analysis/design-$padded_num.png"
    
    if [ -f "$file" ]; then
        echo "📱 Opening Design $padded_num..."
        echo "File: $file"
        
        # Try different image viewers
        if command -v open &> /dev/null; then
            open "$file"
        elif command -v xdg-open &> /dev/null; then
            xdg-open "$file"
        elif command -v eog &> /dev/null; then
            eog "$file" &
        elif command -v gwenview &> /dev/null; then
            gwenview "$file" &
        else
            echo "No image viewer found. Please open manually: $file"
        fi
        
        echo ""
        echo "📝 Document your findings in: REVIEW-DOCUMENTATION.md"
        echo "🗂️ Available categories:"
        echo "   auth/ home/ test-flow/step1-emotions/ test-flow/step2-questions/"
        echo "   test-flow/step3-behaviors/ test-flow/step4-summary/ profile/"
        echo "   results/ features/ modals/ components/"
        echo ""
    else
        echo "❌ Design file not found: $file"
    fi
}

# Function to categorize a design
categorize_design() {
    local design_num=$1
    local category=$2
    local custom_name=$3
    
    local padded_num=$(printf "%02d" $design_num)
    local source="assets/design-analysis/design-$padded_num.png"
    
    if [ -z "$custom_name" ]; then
        local target="assets/design-analysis/categorized/$category/design-$padded_num.png"
    else
        local target="assets/design-analysis/categorized/$category/$custom_name.png"
    fi
    
    if [ -f "$source" ]; then
        mkdir -p "assets/design-analysis/categorized/$category"
        cp "$source" "$target"
        echo "✅ Categorized Design $padded_num → $category/$custom_name"
    else
        echo "❌ Source file not found: $source"
    fi
}

# Function to show batch of designs
show_batch() {
    local start=$1
    local end=$2
    
    echo "🔍 Opening Design Batch: $start-$end"
    for i in $(seq $start $end); do
        show_design $i
        sleep 1  # Small delay between opens
    done
}

# Main menu
if [ "$#" -eq 0 ]; then
    echo "🔍 Review Commands:"
    echo ""
    echo "📱 View specific design:"
    echo "   $0 show 1         # Show design-01.png"
    echo "   $0 show 5         # Show design-05.png"
    echo ""
    echo "📂 View batch of designs:"
    echo "   $0 batch 1 10     # Show designs 1-10"
    echo "   $0 batch 11 20    # Show designs 11-20"
    echo ""
    echo "🗂️ Categorize design:"
    echo "   $0 cat 1 home                    # Move design-01 to home/"
    echo "   $0 cat 5 test-flow/step1-emotions # Move design-05 to test-flow/step1-emotions/"
    echo "   $0 cat 10 auth login-screen      # Move design-10 to auth/login-screen.png"
    echo ""
    echo "📋 Quick review workflow:"
    echo "   $0 batch 1 5      # Review first 5 designs"
    echo "   # Document findings in REVIEW-DOCUMENTATION.md"
    echo "   # Categorize using: $0 cat [design#] [category] [optional-name]"
    echo ""
    echo "📁 Available categories:"
    ls -1 assets/design-analysis/categorized/
    echo ""
    echo "🎯 Current progress: $(ls assets/design-analysis/categorized/*/*.png 2>/dev/null | wc -l) designs categorized"
    
elif [ "$1" = "show" ]; then
    if [ -n "$2" ]; then
        show_design $2
    else
        echo "Usage: $0 show [design_number]"
    fi
    
elif [ "$1" = "batch" ]; then
    if [ -n "$2" ] && [ -n "$3" ]; then
        show_batch $2 $3
    else
        echo "Usage: $0 batch [start_number] [end_number]"
    fi
    
elif [ "$1" = "cat" ]; then
    if [ -n "$2" ] && [ -n "$3" ]; then
        categorize_design $2 $3 $4
    else
        echo "Usage: $0 cat [design_number] [category] [optional_custom_name]"
        echo "Categories: auth, home, test-flow/step1-emotions, test-flow/step2-questions,"
        echo "           test-flow/step3-behaviors, test-flow/step4-summary, profile,"
        echo "           results, features, modals, components"
    fi
    
elif [ "$1" = "progress" ]; then
    echo "📊 Review Progress:"
    echo "=================="
    total_designs=67
    categorized=$(find assets/design-analysis/categorized/ -name "*.png" 2>/dev/null | wc -l)
    remaining=$((total_designs - categorized))
    
    echo "✅ Categorized: $categorized designs"
    echo "⏳ Remaining: $remaining designs"
    echo "📈 Progress: $(($categorized * 100 / $total_designs))% complete"
    echo ""
    echo "📂 Category breakdown:"
    for dir in assets/design-analysis/categorized/*/; do
        if [ -d "$dir" ]; then
            count=$(ls "$dir"*.png 2>/dev/null | wc -l)
            category=$(basename "$dir")
            echo "   $category: $count designs"
        fi
    done
    
else
    echo "❌ Unknown command: $1"
    echo "Use: $0 [show|batch|cat|progress] [options...]"
fi
