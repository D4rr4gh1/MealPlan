"use client";

import { useState } from "react";
const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const MEAL_KEYS = ["breakfast","snack1","lunch","snack2","dinner"];
const MEAL_LABELS = ["Breakfast","Morning Snack","Lunch","Afternoon Snack","Dinner"];
const MEAL_TIMES = ["8:00am","10:30am","1:00pm","4:30pm","7:00pm"];
const TAG_CFG = {
  "fibre":         { bg:"#e8f5e9", color:"#2e7d32", label:"Fibre" },
  "probiotic":     { bg:"#e3f2fd", color:"#1565c0", label:"Probiotic" },
  "prebiotic":     { bg:"#f3e5f5", color:"#6a1b9a", label:"Prebiotic" },
  "omega-3":       { bg:"#fff8e1", color:"#e65100", label:"Omega-3" },
  "protein":       { bg:"#fce4ec", color:"#880e4f", label:"Protein" },
  "calorie+":      { bg:"#f1f8e9", color:"#558b2f", label:"Cal+" },
  "plant protein": { bg:"#e8f5e9", color:"#1b5e20", label:"Plant Protein" },
};
const week1 = {
  Monday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"Whole milk lifts calorie density without extra volume.",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Banana + mixed nuts",["prebiotic","calorie+"],"Banana feeds gut bacteria; nuts add healthy fats and calories.",["Banana - 1","Mixed nuts - 40g","~320 kcal"]],
    lunch: ["BBQ chicken wrap + lettuce + guac + grapes",["protein","fibre","calorie+"],"Use a wholegrain wrap to boost fibre. Guac provides healthy fats.",["Wholegrain wrap (large) - 65g","Chicken breast (cooked) - 150g","BBQ sauce - 20g","Romaine lettuce - 40g","Guacamole - 60g","Grapes - 80g","~620 kcal"]],
    snack2: ["Kefir + pitta + hummus",["probiotic","fibre","calorie+"],"Kefir provides live cultures daily. Pitta and hummus adds prebiotic fibre.",["Kefir (plain) - 250ml","Wholemeal pitta - 1","Hummus - 60g","~380 kcal"]],
    dinner: ["Turkey chilli + brown rice",["protein","fibre","calorie+"],"Add kidney beans and olive oil to boost fibre and calories.",["Turkey mince (lean) - 175g","Kidney beans (tinned) - 120g","Chopped tomatoes - 200g","Brown rice, dry - 90g","Olive oil - 15ml","Onion, garlic, spices","~720 kcal"]],
  },
  Tuesday: {
    breakfast: ["Eggs + avocado + sourdough + rocket",["protein","fibre","calorie+"],"Rocket adds a leafy green. Sourdough is easier to digest due to fermentation.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough toast - 2 slices (90g)","Rocket - 30g","Butter - 10g","~620 kcal"]],
    snack1: ["Kiwi + grapes + mixed nuts",["fibre","calorie+"],"Kiwi contains actinidin, an enzyme that actively aids protein digestion.",["Kiwi - 2 (160g)","Grapes - 80g","Mixed nuts - 35g","~310 kcal"]],
    lunch: ["Turkey chilli + rice (leftovers)",["protein","fibre","calorie+"],"Cooled and reheated rice develops resistant starch - excellent prebiotic fuel.",["Turkey chilli (leftover) - 300g","Brown rice, cooked - 180g","Greek yoghurt topping - 50g","~640 kcal"]],
    snack2: ["Kefir + peanut butter rice cakes",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Peanut butter - 25g","~370 kcal"]],
    dinner: ["Miko's chicken and veg bake",["protein","fibre","calorie+"],"Load with varied veg (courgette, peppers, spinach). Add olive oil generously for calories.",["Chicken thighs (skin-on) - 200g","Courgette - 100g","Red pepper - 100g","Spinach - 60g","Olive oil - 20ml","Wholegrain side - 80g dry","~720 kcal"]],
  },
  Wednesday: {
    breakfast: ["Yoghurt bowl + granola + strawberries + dates + honey + flaxseed",["probiotic","fibre","calorie+"],"Flaxseed added - excellent for gut motility. Full-fat yoghurt for calories.",["Full-fat Greek yoghurt - 200g","Granola - 60g","Strawberries - 80g","Medjool dates - 2 (40g)","Honey - 10g","Ground flaxseed - 15g","~600 kcal"]],
    snack1: ["Kiwi + mixed nuts",["fibre","calorie+"],"",["Kiwi - 2 (160g)","Mixed nuts - 40g","~270 kcal"]],
    lunch: ["Lentil + sweet potato soup + sourdough + grapes",["fibre","plant protein","prebiotic","calorie+"],"Lentils are among the best fibre sources for gut bacteria diversity.",["Red lentils, dry - 80g","Sweet potato - 150g","Vegetable stock - 500ml","Sourdough - 2 slices (90g)","Butter - 10g","Grapes - 80g","~640 kcal"]],
    snack2: ["Kefir + peanut butter rice cakes",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Peanut butter - 25g","~370 kcal"]],
    dinner: ["Miko's chicken and veg bake + kale",["protein","fibre","calorie+"],"Kale added as a leafy green. Vary the veg from Tuesday for microbiome diversity.",["Chicken thighs (skin-on) - 200g","Kale - 80g","Broccoli - 100g","Olive oil - 20ml","Wholegrain side - 80g dry","~700 kcal"]],
  },
  Thursday: {
    breakfast: ["Yoghurt bowl + granola + strawberries + dates + honey",["probiotic","fibre","calorie+"],"Consistent probiotic breakfast. Vary the fruit from Wednesday for diversity.",["Full-fat Greek yoghurt - 200g","Granola - 60g","Strawberries - 80g","Medjool dates - 2 (40g)","Honey - 10g","~560 kcal"]],
    snack1: ["Banana + mixed nuts",["prebiotic","calorie+"],"",["Banana - 1","Mixed nuts - 40g","~310 kcal"]],
    lunch: ["Lentil + sweet potato soup + sourdough",["fibre","plant protein","prebiotic","calorie+"],"Leftover soup is fine. Add a drizzle of olive oil for extra calories.",["Lentil and sweet potato soup - 400g","Sourdough - 2 slices (90g)","Olive oil drizzle - 15ml","~580 kcal"]],
    snack2: ["Apple + peanut butter + kefir",["probiotic","prebiotic","calorie+"],"Apple skin is rich in pectin - a key prebiotic fibre. Synbiotic pairing with kefir.",["Apple - 1","Peanut butter - 30g","Kefir (plain) - 200ml","~360 kcal"]],
    dinner: ["Burrito - black beans + kidney beans",["fibre","plant protein","calorie+"],"Homemade only. Use a wholegrain wrap, load with beans and guac for fibre and calories.",["Wholegrain wrap (large) - 65g","Black beans (tinned) - 100g","Kidney beans (tinned) - 100g","Brown rice, cooked - 120g","Guacamole - 60g","Soured cream - 40g","Mixed leaves - 30g","~760 kcal"]],
  },
  Friday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Apple + mixed nuts",["prebiotic","calorie+"],"",["Apple - 1","Mixed nuts - 40g","~280 kcal"]],
    lunch: ["Burrito (leftover)",["fibre","plant protein","calorie+"],"Cooled beans develop resistant starch overnight - a bonus prebiotic effect.",["Leftover burrito filling - 300g","Wholegrain wrap - 1 (65g)","Guacamole - 40g","~600 kcal"]],
    snack2: ["Kefir",["probiotic"],"",["Kefir (plain) - 300ml","~180 kcal"]],
    dinner: ["Salmon + roast potatoes + broccoli",["omega-3","fibre","calorie+"],"Salmon is the preferred oily fish. Roast potatoes in olive oil for calorie density.",["Salmon fillet - 200g","Potatoes - 250g","Broccoli - 150g","Olive oil - 20ml","Lemon, garlic","~750 kcal"]],
  },
  Saturday: {
    breakfast: ["Eggs + avocado + sourdough",["protein","fibre","calorie+"],"",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Butter - 10g","~590 kcal"]],
    snack1: ["Choice of fruit + Greek yoghurt + honey",["probiotic","calorie+"],"Greek yoghurt replaces plain fruit for a probiotic and calorie boost.",["Full-fat Greek yoghurt - 150g","Seasonal fruit - 100g","Honey - 10g","~280 kcal"]],
    lunch: ["Chicken pasta + spinach + olive oil + parmesan",["protein","fibre","calorie+"],"Use wholegrain pasta and add spinach. Olive oil adds calories.",["Wholegrain pasta, dry - 100g","Chicken breast (cooked) - 150g","Spinach - 60g","Olive oil - 20ml","Parmesan - 20g","~720 kcal"]],
    snack2: ["Kefir",["probiotic"],"",["Kefir (plain) - 300ml","~180 kcal"]],
    dinner: ["Loaded taco potato bowls",["fibre","plant protein","calorie+"],"Add black beans, guac, and soured cream. A strong, high-calorie gut-friendly dinner.",["Jacket potato - 280g","Black beans (tinned) - 120g","Guacamole - 60g","Soured cream - 50g","Salsa - 40g","Mixed leaves - 30g","~720 kcal"]],
  },
  Sunday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Choice of fruit + mixed nuts + dark chocolate (85%)",["prebiotic","calorie+"],"Dark chocolate feeds gut bacteria. 85% or above only.",["Seasonal fruit - 120g","Mixed nuts - 40g","Dark chocolate (85%) - 25g","~380 kcal"]],
    lunch: ["Chicken wrap + spinach + hummus + roasted peppers",["protein","fibre","calorie+"],"Roasted peppers add colour and diversity. Hummus gives prebiotic fibre.",["Wholegrain wrap (large) - 65g","Chicken breast (cooked) - 150g","Hummus - 60g","Roasted peppers (jar) - 80g","Spinach - 40g","~620 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Chickpea curry + brown rice + naan",["fibre","plant protein","calorie+"],"One of the best gut-health dinners. Add spinach into the curry for a leafy green.",["Chickpeas (tinned) - 240g","Brown rice, dry - 90g","Naan - 1 (100g)","Spinach - 60g","Coconut milk - 100ml","Onion, garlic, ginger, spices","~820 kcal"]],
  },
};
const week2 = {
  Monday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"Whole milk lifts calorie density without extra volume.",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Banana + almond butter + walnuts",["prebiotic","calorie+"],"Walnuts are anti-inflammatory; banana feeds gut bacteria.",["Banana - 1","Almond butter - 30g","Walnuts - 30g","~400 kcal"]],
    lunch: ["Tuna steak + roast sweet potato + spinach + lemon tahini drizzle",["omega-3","fibre","calorie+"],"Tuna is a great omega-3 source. Tahini adds calories and calcium.",["Tuna steak - 200g","Sweet potato - 200g","Spinach - 80g","Tahini - 25g","Lemon juice - 15ml","Olive oil - 15ml","~680 kcal"]],
    snack2: ["Kefir + mixed seeds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Mixed seeds - 25g","~230 kcal"]],
    dinner: ["Chickpea and sweet potato curry + brown rice + naan",["fibre","plant protein","calorie+"],"High-fibre legume base; brown rice adds resistant starch.",["Chickpeas (tinned) - 240g","Sweet potato - 150g","Brown rice, dry - 90g","Naan - 1 (100g)","Coconut milk - 100ml","Onion, garlic, ginger, spices","~820 kcal"]],
  },
  Tuesday: {
    breakfast: ["Scrambled eggs + avocado + sourdough + rocket",["protein","fibre","calorie+"],"Rocket adds a leafy green missing from Week 1.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Rocket - 30g","Butter - 10g","~620 kcal"]],
    snack1: ["Kiwi + grapes + mixed nuts",["fibre","calorie+"],"",["Kiwi - 2 (160g)","Grapes - 80g","Mixed nuts - 35g","~310 kcal"]],
    lunch: ["Lentil and leek soup + sourdough + olive oil drizzle",["prebiotic","fibre","calorie+"],"Leek is a key prebiotic - feeds your kefir's bacteria.",["Red lentils, dry - 80g","Leek - 120g","Vegetable stock - 500ml","Sourdough - 2 slices (90g)","Olive oil drizzle - 20ml","~620 kcal"]],
    snack2: ["Kefir + peanut butter rice cakes",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Peanut butter - 25g","~370 kcal"]],
    dinner: ["Salmon fillet + roast broccoli + roast potatoes + garlic butter",["omega-3","fibre","calorie+"],"Garlic is a powerful prebiotic. No cherry tomatoes - swapped for extra broccoli.",["Salmon fillet - 200g","Broccoli - 200g","Potatoes - 250g","Butter - 20g","Garlic - 3 cloves","Olive oil - 15ml","~780 kcal"]],
  },
  Wednesday: {
    breakfast: ["Yoghurt bowl + granola + strawberries + dates + honey + flaxseed",["probiotic","fibre","calorie+"],"Flaxseed added for gut motility. Full-fat yoghurt for calories.",["Full-fat Greek yoghurt - 200g","Granola - 60g","Strawberries - 80g","Medjool dates - 2 (40g)","Honey - 10g","Ground flaxseed - 15g","~600 kcal"]],
    snack1: ["Apple + peanut butter + walnuts",["prebiotic","calorie+"],"Apple skin is rich in pectin, a prebiotic fibre.",["Apple - 1","Peanut butter - 30g","Walnuts - 25g","~370 kcal"]],
    lunch: ["Turkey chilli + rice + soured cream + mixed leaves",["protein","fibre","calorie+"],"Soured cream adds probiotics and calories. Mixed leaves replace cherry tomatoes.",["Turkey mince (lean) - 175g","Kidney beans (tinned) - 120g","Chopped tomatoes - 200g","Brown rice, cooked - 200g","Soured cream - 50g","Mixed leaves - 40g","~720 kcal"]],
    snack2: ["Kefir + handful of almonds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Almonds - 35g","~310 kcal"]],
    dinner: ["Miko's chicken and veg bake + wholegrain side + kale",["protein","fibre","calorie+"],"Kale as leafy green; wholegrain carb boosts calories.",["Chicken thighs (skin-on) - 200g","Kale - 80g","Courgette - 100g","Red pepper - 100g","Olive oil - 20ml","Wholegrain bread or rice - 80g dry","~720 kcal"]],
  },
  Thursday: {
    breakfast: ["Oats + banana + chia seeds + almond butter + whole milk",["fibre","prebiotic","calorie+"],"Banana variation adds prebiotic fibre variety vs blueberry days.",["Rolled oats - 90g","Whole milk - 300ml","Banana - 1","Chia seeds - 15g","Almond butter - 30g","~650 kcal"]],
    snack1: ["Banana + mixed nuts",["prebiotic","calorie+"],"",["Banana - 1","Mixed nuts - 40g","~310 kcal"]],
    lunch: ["Tuna mayo on sourdough + sliced avocado + cucumber",["omega-3","fibre","calorie+"],"Cucumber replaces cherry tomatoes - still adds freshness.",["Tuna (tinned) - 160g","Greek yoghurt (mayo sub) - 40g","Sourdough - 2 slices (90g)","Avocado - 1/2 (80g)","Cucumber - 80g","~600 kcal"]],
    snack2: ["Apple + peanut butter + kefir",["probiotic","prebiotic","calorie+"],"Synbiotic pairing - probiotic kefir with prebiotic apple pectin.",["Apple - 1","Peanut butter - 30g","Kefir (plain) - 200ml","~360 kcal"]],
    dinner: ["Beef and black bean burrito bowl + brown rice + guac + salsa",["protein","fibre","calorie+"],"Homemade only. Black beans are excellent for gut health.",["Lean beef mince - 150g","Black beans (tinned) - 120g","Brown rice, dry - 90g","Guacamole - 60g","Salsa - 40g","Mixed leaves - 30g","~780 kcal"]],
  },
  Friday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Mango + mixed nuts + coconut flakes",["fibre","calorie+"],"Mango contains amylase enzymes that aid digestion. Coconut flakes add healthy fats.",["Mango - 150g","Mixed nuts - 40g","Coconut flakes (unsweetened) - 15g","~360 kcal"]],
    lunch: ["Chicken and roasted veg wrap + hummus + spinach (wholegrain wrap)",["protein","fibre","calorie+"],"Wholegrain wrap specified. Hummus gives prebiotic fibre.",["Wholegrain wrap (large) - 65g","Chicken breast (cooked) - 150g","Roasted peppers and courgette - 120g","Hummus - 60g","Spinach - 40g","~640 kcal"]],
    snack2: ["Kefir",["probiotic"],"",["Kefir (plain) - 300ml","~180 kcal"]],
    dinner: ["Loaded baked potato + tuna + sweetcorn + Greek yoghurt + mixed salad",["protein","fibre","calorie+"],"Cooled potato has resistant starch. Greek yoghurt replaces mayo and adds probiotics.",["Jacket potato - 280g","Tuna (tinned) - 160g","Sweetcorn - 80g","Full-fat Greek yoghurt - 60g","Mixed salad leaves - 50g","Olive oil dressing - 15ml","~700 kcal"]],
  },
  Saturday: {
    breakfast: ["3 eggs + avocado + sourdough + wilted spinach + feta",["protein","fibre","calorie+","probiotic"],"Feta adds probiotic content and extra calories.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Spinach - 60g","Feta - 40g","Olive oil - 10ml","~680 kcal"]],
    snack1: ["Choice of fruit + Greek yoghurt + honey",["probiotic","calorie+"],"",["Full-fat Greek yoghurt - 150g","Seasonal fruit - 100g","Honey - 10g","~280 kcal"]],
    lunch: ["Chicken and avocado pasta + roasted peppers + olive oil + basil",["calorie+","fibre","protein"],"Roasted peppers replace cherry tomatoes. Use wholegrain pasta.",["Wholegrain pasta, dry - 100g","Chicken breast (cooked) - 150g","Avocado - 1/2 (80g)","Roasted peppers - 80g","Olive oil - 20ml","Fresh basil","~740 kcal"]],
    snack2: ["Kefir + rice cakes + almond butter",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Almond butter - 25g","~360 kcal"]],
    dinner: ["Loaded taco potato bowls + black beans + guac + soured cream + salsa",["fibre","plant protein","calorie+"],"A favourite worth keeping in the rotation.",["Jacket potato - 280g","Black beans (tinned) - 120g","Guacamole - 60g","Soured cream - 50g","Salsa - 40g","Mixed leaves - 30g","~720 kcal"]],
  },
  Sunday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Choice of fruit + mixed nuts + dark chocolate (85%)",["prebiotic","calorie+"],"Dark chocolate feeds gut bacteria. 85% or above only.",["Seasonal fruit - 120g","Mixed nuts - 40g","Dark chocolate (85%) - 25g","~380 kcal"]],
    lunch: ["Chicken wrap + spinach + hummus + roasted peppers",["protein","fibre","calorie+"],"Roasted peppers for colour and diversity. Hummus gives prebiotic fibre.",["Wholegrain wrap (large) - 65g","Chicken breast (cooked) - 150g","Hummus - 60g","Roasted peppers - 80g","Spinach - 40g","~620 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Salmon fillet + asparagus + lemon + roast potatoes + garlic",["omega-3","prebiotic","calorie+"],"Asparagus is one of the best prebiotic foods.",["Salmon fillet - 200g","Asparagus - 150g","Potatoes - 250g","Garlic - 3 cloves","Olive oil - 20ml","Lemon - 1/2","~760 kcal"]],
  },
};
const week3 = {
  Monday: {
    breakfast: ["Oats + raspberries + hemp seeds + almond butter + whole milk",["fibre","calorie+"],"Raspberries have one of the highest fibre contents of any fruit. Hemp seeds add complete protein.",["Rolled oats - 90g","Whole milk - 300ml","Raspberries - 80g","Hemp seeds - 20g","Almond butter - 30g","~640 kcal"]],
    snack1: ["Pear + walnuts + dark chocolate (85%)",["prebiotic","calorie+"],"Pear skin contains pectin - a strong prebiotic. Walnuts have the best omega-3 of any nut.",["Pear - 1","Walnuts - 35g","Dark chocolate (85%) - 20g","~370 kcal"]],
    lunch: ["Prawn and avocado wholegrain wrap + spinach + cucumber",["protein","omega-3","fibre","calorie+"],"Prawns are lean and high in zinc which supports gut lining integrity.",["Wholegrain wrap (large) - 65g","King prawns (cooked) - 150g","Avocado - 1/2 (80g)","Spinach - 40g","Cucumber - 60g","Lemon juice - 10ml","~580 kcal"]],
    snack2: ["Kefir + peanut butter rice cakes",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Peanut butter - 25g","~370 kcal"]],
    dinner: ["Lamb kofta + brown rice + tzatziki + roasted courgette",["protein","probiotic","calorie+"],"Lamb introduces a new red meat for diversity. Tzatziki (yoghurt-based) adds probiotics.",["Lamb mince - 175g","Brown rice, dry - 90g","Greek yoghurt (tzatziki) - 80g","Courgette - 150g","Garlic, cumin, coriander","Olive oil - 15ml","~800 kcal"]],
  },
  Tuesday: {
    breakfast: ["Eggs + avocado + sourdough + spinach + feta",["protein","fibre","probiotic","calorie+"],"Feta crumbled over the top adds probiotic content and extra calories.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Spinach - 60g","Feta - 40g","Olive oil - 10ml","~680 kcal"]],
    snack1: ["Mango + mixed nuts + coconut flakes",["fibre","calorie+"],"Mango contains amylase enzymes that aid digestion.",["Mango - 150g","Mixed nuts - 40g","Coconut flakes (unsweetened) - 15g","~360 kcal"]],
    lunch: ["Fennel and white bean soup + sourdough + olive oil",["prebiotic","fibre","plant protein","calorie+"],"Fennel is a powerful prebiotic and directly reduces bloating through anti-spasmodic properties.",["Fennel bulb - 200g","White beans (tinned) - 150g","Vegetable stock - 500ml","Sourdough - 2 slices (90g)","Olive oil - 20ml","Garlic - 2 cloves","~640 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Prawn stir-fry + brown rice + pak choi + ginger + garlic",["protein","omega-3","prebiotic","fibre","calorie+"],"Ginger is anti-inflammatory and aids gut motility. Pak choi adds a new leafy green.",["King prawns (raw) - 200g","Brown rice, dry - 90g","Pak choi - 150g","Fresh ginger - 15g","Garlic - 3 cloves","Soy sauce (low sodium) - 20ml","Sesame oil - 15ml","~720 kcal"]],
  },
  Wednesday: {
    breakfast: ["Yoghurt bowl + granola + blueberries + dates + honey + flaxseed",["probiotic","fibre","calorie+"],"Rotating fruit from strawberries to blueberries keeps plant food diversity high.",["Full-fat Greek yoghurt - 200g","Granola - 60g","Blueberries - 80g","Medjool dates - 2 (40g)","Honey - 10g","Ground flaxseed - 15g","~600 kcal"]],
    snack1: ["Apple + almond butter + mixed seeds",["prebiotic","calorie+"],"",["Apple - 1","Almond butter - 30g","Mixed seeds - 15g","~360 kcal"]],
    lunch: ["Lamb kofta (leftover) + wholegrain flatbread + hummus + mixed leaves",["protein","fibre","calorie+"],"Batch cooking the kofta makes lunch effortless. Hummus adds prebiotic fibre.",["Lamb kofta (leftover) - 150g","Wholegrain flatbread - 1 (70g)","Hummus - 60g","Mixed leaves - 50g","~620 kcal"]],
    snack2: ["Kefir + almonds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Almonds - 35g","~310 kcal"]],
    dinner: ["Salmon + roasted asparagus + sweet potato mash + garlic",["omega-3","prebiotic","fibre","calorie+"],"Sweet potato mash with butter is more calorie-dense than plain. Asparagus is a top prebiotic.",["Salmon fillet - 200g","Asparagus - 150g","Sweet potato - 250g","Butter - 20g","Garlic - 2 cloves","Olive oil - 15ml","~780 kcal"]],
  },
  Thursday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Banana + walnuts",["prebiotic","calorie+"],"",["Banana - 1","Walnuts - 40g","~340 kcal"]],
    lunch: ["Spiced lentil and spinach soup + sourdough + butter",["fibre","plant protein","prebiotic","calorie+"],"Lentils and spinach is one of the most iron-rich plant combinations. Cumin aids digestion.",["Red lentils, dry - 80g","Spinach - 80g","Vegetable stock - 500ml","Sourdough - 2 slices (90g)","Butter - 15g","Cumin, turmeric, garlic","~600 kcal"]],
    snack2: ["Apple + peanut butter + kefir",["probiotic","prebiotic","calorie+"],"Synbiotic pairing - probiotic kefir with prebiotic apple pectin.",["Apple - 1","Peanut butter - 30g","Kefir (plain) - 200ml","~360 kcal"]],
    dinner: ["Chicken and butterbean stew + crusty wholegrain bread",["protein","fibre","plant protein","calorie+"],"Butterbeans are gentler on the gut than kidney beans and still excellent for fibre.",["Chicken thighs (boneless) - 200g","Butterbeans (tinned) - 150g","Chopped tomatoes - 200g","Onion - 1 medium","Garlic - 3 cloves","Wholegrain bread - 2 slices (80g)","Olive oil - 20ml","~780 kcal"]],
  },
  Friday: {
    breakfast: ["Oats + raspberries + hemp seeds + almond butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Raspberries - 80g","Hemp seeds - 20g","Almond butter - 30g","~640 kcal"]],
    snack1: ["Pear + mixed nuts",["prebiotic","calorie+"],"Pear is one of the highest-fibre fruits and a good prebiotic.",["Pear - 1","Mixed nuts - 40g","~310 kcal"]],
    lunch: ["Chicken and butterbean stew (leftover) + wholegrain bread",["protein","fibre","calorie+"],"Cooled and reheated beans have higher resistant starch content.",["Chicken butterbean stew (leftover) - 350g","Wholegrain bread - 1 slice (40g)","Olive oil drizzle - 10ml","~580 kcal"]],
    snack2: ["Kefir + rice cakes + almond butter",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Almond butter - 25g","~360 kcal"]],
    dinner: ["Baked cod + roast potatoes + tenderstem broccoli + lemon butter",["protein","fibre","calorie+"],"Cod is mild and easy to digest. Tenderstem broccoli supports gut lining health.",["Cod fillet - 220g","Potatoes - 250g","Tenderstem broccoli - 150g","Butter - 20g","Lemon - 1/2","Garlic - 2 cloves","Olive oil - 15ml","~740 kcal"]],
  },
  Saturday: {
    breakfast: ["Eggs + avocado + sourdough + rocket + parmesan",["protein","fibre","calorie+"],"Parmesan adds aged cheese - a fermented food with probiotic benefit and calorie density.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Rocket - 30g","Parmesan - 25g","Olive oil - 10ml","~680 kcal"]],
    snack1: ["Choice of fruit + Greek yoghurt + honey + granola",["probiotic","calorie+"],"Adding granola makes this more calorie-dense as a weekend snack.",["Full-fat Greek yoghurt - 150g","Seasonal fruit - 100g","Honey - 10g","Granola - 30g","~380 kcal"]],
    lunch: ["Prawn pasta + garlic + spinach + olive oil + lemon + parmesan",["protein","omega-3","prebiotic","fibre","calorie+"],"Garlic-infused olive oil is a classic prebiotic delivery. Wholegrain pasta adds fibre.",["Wholegrain pasta, dry - 100g","King prawns (cooked) - 150g","Spinach - 80g","Garlic - 3 cloves","Olive oil - 25ml","Lemon juice - 15ml","Parmesan - 20g","~760 kcal"]],
    snack2: ["Kefir + mixed seeds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Mixed seeds - 25g","~230 kcal"]],
    dinner: ["Slow-cooked lamb shoulder + roast root veg + wholegrain bread",["protein","fibre","calorie+"],"Root veg (parsnip, carrot, swede) are excellent prebiotic sources. Slow cooking produces gut-lining-supporting gelatin.",["Lamb shoulder - 200g","Parsnip - 100g","Carrot - 100g","Swede - 100g","Wholegrain bread - 1 slice (40g)","Olive oil - 20ml","Rosemary, garlic","~820 kcal"]],
  },
  Sunday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Choice of fruit + mixed nuts + dark chocolate (85%)",["prebiotic","calorie+"],"Dark chocolate feeds gut bacteria. 85% or above only.",["Seasonal fruit - 120g","Mixed nuts - 40g","Dark chocolate (85%) - 25g","~380 kcal"]],
    lunch: ["Slow-cooked lamb (leftover) wrap + hummus + roasted peppers + spinach",["protein","fibre","calorie+"],"Shredded leftover lamb makes an excellent Sunday wrap. Hummus adds prebiotic chickpeas.",["Lamb (leftover) - 150g","Wholegrain wrap (large) - 65g","Hummus - 60g","Roasted peppers - 80g","Spinach - 40g","~660 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Black bean and sweet potato enchiladas + brown rice + soured cream",["fibre","plant protein","probiotic","calorie+"],"Fully plant-based Sunday. Soured cream adds probiotics. Black beans are among the highest-fibre legumes.",["Black beans (tinned) - 200g","Sweet potato - 200g","Wholegrain tortillas - 2 (130g)","Brown rice, dry - 80g","Soured cream - 60g","Salsa - 50g","Cheddar - 40g","~880 kcal"]],
  },
};
const week4 = {
  Monday: {
    breakfast: ["Oats + mixed berries + chia seeds + cashew butter + whole milk",["fibre","calorie+"],"Cashew butter offers different minerals - manganese and copper support gut enzyme function.",["Rolled oats - 90g","Whole milk - 300ml","Mixed berries (fresh/frozen) - 80g","Chia seeds - 15g","Cashew butter - 30g","~630 kcal"]],
    snack1: ["Banana + Brazil nuts + dark chocolate (85%)",["prebiotic","calorie+"],"Brazil nuts are the richest dietary source of selenium, which supports gut immunity.",["Banana - 1","Brazil nuts - 30g","Dark chocolate (85%) - 20g","~400 kcal"]],
    lunch: ["Tuna and white bean salad + sourdough + olive oil dressing",["omega-3","fibre","plant protein","calorie+"],"White beans are gentler on sensitive guts. Tuna and beans together give a complete protein.",["Tuna (tinned) - 160g","White beans (tinned) - 120g","Mixed leaves - 60g","Cucumber - 60g","Olive oil - 20ml","Lemon juice - 10ml","Sourdough - 1 slice (45g)","~620 kcal"]],
    snack2: ["Kefir + peanut butter rice cakes",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Rice cakes - 3","Peanut butter - 25g","~370 kcal"]],
    dinner: ["Chicken and vegetable red Thai curry + jasmine rice",["protein","fibre","calorie+"],"Coconut milk is calorie-dense and easy on the gut. Lemongrass and galangal have mild anti-inflammatory effects.",["Chicken breast - 175g","Red Thai curry paste - 30g","Coconut milk - 150ml","Mixed veg (courgette, pepper, pak choi) - 200g","Jasmine rice, dry - 90g","~800 kcal"]],
  },
  Tuesday: {
    breakfast: ["Eggs + avocado + sourdough + wilted kale + chilli flakes",["protein","fibre","calorie+"],"Kale is nutrient-dense. A pinch of chilli stimulates digestive enzyme secretion.",["Eggs - 3 large","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Kale - 60g","Olive oil - 15ml","Chilli flakes - pinch","~650 kcal"]],
    snack1: ["Kiwi + grapes + walnuts",["fibre","calorie+"],"",["Kiwi - 2 (160g)","Grapes - 80g","Walnuts - 35g","~320 kcal"]],
    lunch: ["Roasted red pepper and lentil soup + sourdough + butter",["fibre","plant protein","prebiotic","calorie+"],"Red pepper is rich in vitamin C which increases iron absorption from the lentils.",["Red lentils, dry - 80g","Roasted red peppers (jar) - 150g","Vegetable stock - 500ml","Sourdough - 2 slices (90g)","Butter - 15g","Garlic - 2 cloves","Smoked paprika - 1 tsp","~630 kcal"]],
    snack2: ["Kefir + almonds + mixed seeds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Almonds - 25g","Mixed seeds - 15g","~320 kcal"]],
    dinner: ["Beef stir-fry + brown rice + tenderstem broccoli + ginger + garlic",["protein","prebiotic","fibre","calorie+"],"Lean beef strips add variety. Ginger and garlic form a powerful anti-inflammatory prebiotic base.",["Lean beef strips - 180g","Brown rice, dry - 90g","Tenderstem broccoli - 150g","Fresh ginger - 15g","Garlic - 3 cloves","Soy sauce (low sodium) - 20ml","Sesame oil - 15ml","~760 kcal"]],
  },
  Wednesday: {
    breakfast: ["Yoghurt bowl + granola + mango + dates + honey + flaxseed",["probiotic","fibre","calorie+"],"Mango amylase enzymes directly into a probiotic meal - a strong digestive combination.",["Full-fat Greek yoghurt - 200g","Granola - 60g","Mango - 80g","Medjool dates - 2 (40g)","Honey - 10g","Ground flaxseed - 15g","~610 kcal"]],
    snack1: ["Pear + cashew butter + mixed seeds",["prebiotic","calorie+"],"Pear is a high-pectin prebiotic fruit.",["Pear - 1","Cashew butter - 30g","Mixed seeds - 15g","~360 kcal"]],
    lunch: ["Chicken and vegetable red Thai curry (leftover) + extra rice",["protein","fibre","calorie+"],"Cooled and reheated rice has higher resistant starch - a strong prebiotic bonus.",["Thai curry (leftover) - 300g","Jasmine rice, cooked - 200g","~620 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Salmon + roasted fennel + roast potatoes + lemon + dill",["omega-3","prebiotic","fibre","calorie+"],"Roasted fennel remains highly prebiotic and its combination with salmon reduces gut inflammation.",["Salmon fillet - 200g","Fennel bulb - 200g","Potatoes - 250g","Lemon - 1","Olive oil - 20ml","Fresh dill","~770 kcal"]],
  },
  Thursday: {
    breakfast: ["Oats + mixed berries + hemp seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Mixed berries - 80g","Hemp seeds - 20g","Peanut butter - 30g","~640 kcal"]],
    snack1: ["Apple + mixed nuts + dark chocolate (85%)",["prebiotic","calorie+"],"",["Apple - 1","Mixed nuts - 35g","Dark chocolate (85%) - 20g","~370 kcal"]],
    lunch: ["Prawn and avocado brown rice bowl + edamame + cucumber + sesame dressing",["protein","omega-3","fibre","calorie+"],"Edamame is new to the rotation - one of the only plant sources of complete protein.",["King prawns (cooked) - 150g","Brown rice, cooked - 200g","Avocado - 1/2 (80g)","Edamame (frozen) - 80g","Cucumber - 60g","Sesame oil - 15ml","Soy sauce - 10ml","~680 kcal"]],
    snack2: ["Apple + peanut butter + kefir",["probiotic","prebiotic","calorie+"],"Synbiotic pairing - probiotic kefir with prebiotic apple pectin.",["Apple - 1","Peanut butter - 30g","Kefir (plain) - 200ml","~360 kcal"]],
    dinner: ["Turkey meatballs + wholegrain spaghetti + tomato and garlic sauce + spinach",["protein","fibre","prebiotic","calorie+"],"Garlic-heavy tomato sauce is a strong prebiotic base. Spinach wilted in adds a leafy green effortlessly.",["Turkey mince (for meatballs) - 175g","Wholegrain spaghetti, dry - 100g","Chopped tomatoes - 200g","Spinach - 80g","Garlic - 4 cloves","Olive oil - 20ml","Parmesan - 20g","~800 kcal"]],
  },
  Friday: {
    breakfast: ["Oats + blueberries + chia seeds + peanut butter + whole milk",["fibre","calorie+"],"",["Rolled oats - 90g","Whole milk - 300ml","Blueberries - 80g","Chia seeds - 15g","Peanut butter - 30g","~620 kcal"]],
    snack1: ["Pear + walnuts",["prebiotic","calorie+"],"",["Pear - 1","Walnuts - 40g","~330 kcal"]],
    lunch: ["Turkey meatballs + spaghetti (leftover)",["protein","fibre","calorie+"],"Cooled pasta develops resistant starch - a free prebiotic bonus from leftovers.",["Turkey meatballs and pasta (leftover) - 400g","Parmesan - 20g","~680 kcal"]],
    snack2: ["Kefir + rice cakes + cashew butter",["probiotic","calorie+"],"Cashew butter rotation keeps nut variety high across the week.",["Kefir (plain) - 250ml","Rice cakes - 3","Cashew butter - 25g","~360 kcal"]],
    dinner: ["Loaded baked potato + pulled chicken + black beans + guac + kefir dressing",["protein","fibre","plant protein","probiotic","calorie+"],"Using kefir as a dressing base instead of soured cream gives an extra probiotic hit.",["Jacket potato - 280g","Chicken breast (shredded) - 150g","Black beans (tinned) - 100g","Guacamole - 60g","Kefir (plain) - 50ml (dressing)","Chives","~760 kcal"]],
  },
  Saturday: {
    breakfast: ["Eggs + avocado + sourdough + rocket + smoked salmon",["protein","omega-3","fibre","calorie+"],"Smoked salmon on a weekend breakfast is calorie-dense and omega-3 rich.",["Eggs - 2 large","Smoked salmon - 80g","Avocado - 1/2 (80g)","Sourdough - 2 slices (90g)","Rocket - 30g","~680 kcal"]],
    snack1: ["Choice of fruit + Greek yoghurt + honey + granola",["probiotic","calorie+"],"",["Full-fat Greek yoghurt - 150g","Seasonal fruit - 100g","Honey - 10g","Granola - 30g","~380 kcal"]],
    lunch: ["Lamb flatbread + tzatziki + roasted veg + hummus",["protein","probiotic","fibre","calorie+"],"Mezze-style Saturday lunch. Tzatziki is probiotic; hummus adds prebiotic fibre.",["Lamb mince, cooked - 150g","Wholegrain flatbread - 2 (140g)","Greek yoghurt (tzatziki) - 80g","Roasted courgette and pepper - 150g","Hummus - 60g","Mint, garlic","~760 kcal"]],
    snack2: ["Kefir + mixed seeds",["probiotic","calorie+"],"",["Kefir (plain) - 250ml","Mixed seeds - 25g","~230 kcal"]],
    dinner: ["Chickpea, spinach and coconut dhal + brown rice + naan",["fibre","plant protein","calorie+"],"Dhal is one of the most gut-friendly dinners possible. Chickpeas add more plant protein than a straight lentil dhal.",["Chickpeas (tinned) - 150g","Red lentils, dry - 60g","Spinach - 80g","Coconut milk - 100ml","Brown rice, dry - 80g","Naan - 1 (100g)","Onion, garlic, turmeric, cumin","~860 kcal"]],
  },
  Sunday: {
    breakfast: ["Oats + mixed berries + chia seeds + almond butter + whole milk",["fibre","calorie+"],"End of the 4-week cycle - cycle back to Week 1 on Monday.",["Rolled oats - 90g","Whole milk - 300ml","Mixed berries - 80g","Chia seeds - 15g","Almond butter - 30g","~630 kcal"]],
    snack1: ["Choice of fruit + mixed nuts + dark chocolate (85%)",["prebiotic","calorie+"],"Dark chocolate feeds gut bacteria. 85% or above only.",["Seasonal fruit - 120g","Mixed nuts - 40g","Dark chocolate (85%) - 25g","~380 kcal"]],
    lunch: ["Salmon and avocado wholegrain wrap + spinach + cucumber + lemon",["omega-3","fibre","calorie+"],"Flaked salmon makes an excellent wrap filling and closes out the week's omega-3 target.",["Salmon fillet, cooked and flaked - 150g","Wholegrain wrap (large) - 65g","Avocado - 1/2 (80g)","Spinach - 40g","Cucumber - 60g","Lemon juice - 10ml","~620 kcal"]],
    snack2: ["Kefir + banana",["probiotic","prebiotic"],"",["Kefir (plain) - 250ml","Banana - 1","~290 kcal"]],
    dinner: ["Roast chicken + roast root veg + wholegrain stuffing + gravy",["protein","fibre","prebiotic","calorie+"],"A celebratory end to the 4-week cycle. Root veg (parsnip, carrot, swede) are prebiotic. Wholegrain stuffing adds fibre.",["Chicken thighs or breast - 220g","Parsnip - 100g","Carrot - 120g","Roasting potatoes - 200g","Wholegrain stuffing mix - 80g","Olive oil - 25ml","Rosemary, garlic","~860 kcal"]],
  },
};

const ALL_WEEKS = [week1, week2, week3, week4];
const WEEK_NOTES = [
  [ "Whole milk added to oat breakfasts - adds ~100 kcal per bowl without extra volume.", "Leafy greens (rocket, spinach, kale) now appear daily - the biggest gap in the original plan.", "Full-fat dairy used throughout - probiotic content and calorie density in one.", "Flaxseed added Wednesday - excellent for gut motility." ],
  [ "At 6ft5 / 74kg you need 3,000-3,200 kcal/day. Calories added via whole milk, nut butters, olive oil and avocado - not larger portions.", "Probiotics (kefir, yoghurt, feta) and prebiotics (garlic, leek, asparagus) daily - this synbiotic combination is more effective for gut repair.", "Oily fish is tuna and salmon only, 3x this week. Omega-3s directly reduce gut inflammation and bloating.", "All cherry tomatoes replaced with roasted peppers, cucumber, or mixed leaves." ],
  [ "Prawns introduced - lean, high in zinc (supports gut lining), and a break from chicken dominance.", "Fennel in Tuesday's soup directly targets bloating via its anti-spasmodic effect on gut smooth muscle.", "Lamb brings red meat variety. Slow cooking produces gelatin which supports gut lining repair.", "New prebiotics: fennel, parsnip, swede, pak choi, and pear - pushing towards 30+ plant foods." ],
  [ "Final week - after Sunday, cycle back to Week 1. Your gut microbiome will have meaningfully diversified.", "Cashew butter completes a 4-week nut butter rotation (peanut, almond, cashew) for mineral diversity.", "Edamame and wholegrain spaghetti are new plant foods, hitting the 30-per-week target.", "By end of Week 4 you will have eaten 50+ distinct plant foods - a strong base for long-term gut health." ],
];

export default function MealPlan() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [expandedMeal, setExpandedMeal] = useState(null);

  const dayData = ALL_WEEKS[activeWeek][DAYS[activeDay]];

  function handleWeekChange(index) {
    setActiveWeek(index);
    setExpandedMeal(null);
  }

  function handleDayChange(index) {
    setActiveDay(index);
    setExpandedMeal(null);
  }

  function handleMealToggle(key) {
    setExpandedMeal(expandedMeal === key ? null : key);
  }

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#fafaf8", minHeight: "100vh", paddingBottom: 40, color: "#1a1a1a" }}>

      {/* Header */}
      <div style={{ background: "#1a2e1a", padding: "16px 16px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.14em", color: "#7cb87c", textTransform: "uppercase", fontWeight: 700 }}>Gut Health / Weight Gain</div>
        <h1 style={{ margin: "3px 0 4px", fontSize: 20, fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>4-Week Rotating Meal Plan</h1>
        <div style={{ fontSize: 11, color: "#8aab8a", marginBottom: 10 }}>3,000-3,200 kcal/day | High fibre | Probiotic and prebiotic rich</div>

        <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
          {["Week 1","Week 2","Week 3","Week 4"].map(function(label, index) {
            return (
              <button key={index} onClick={function() { handleWeekChange(index); }}
                style={{ padding: "6px 11px", borderRadius: 20, border: "none", fontSize: 11, fontWeight: 700, cursor: "pointer", background: activeWeek === index ? "#7cb87c" : "rgba(255,255,255,0.12)", color: activeWeek === index ? "#1a2e1a" : "#c8d8c8" }}>
                {label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 10 }}>
          {DAYS.map(function(dayName, index) {
            return (
              <button key={index} onClick={function() { handleDayChange(index); }}
                style={{ padding: "5px 10px", borderRadius: 20, border: "none", fontSize: 11, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", background: activeDay === index ? "#fff" : "rgba(255,255,255,0.08)", color: activeDay === index ? "#1a2e1a" : "#c8d8c8" }}>
                {dayName.slice(0, 3)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div style={{ padding: "8px 14px", background: "#f0f4f0", borderBottom: "1px solid #e0e8e0", display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 9, color: "#999", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginRight: 4 }}>Key</span>
        {["fibre","probiotic","prebiotic","omega-3","protein","calorie+"].map(function(key) {
          var cfg = TAG_CFG[key];
          return <span key={key} style={{ background: cfg.bg, color: cfg.color, fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 10 }}>{cfg.label}</span>;
        })}
      </div>

      {/* Day heading */}
      <div style={{ padding: "16px 16px 6px" }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#1a2e1a" }}>{DAYS[activeDay]}</h2>
        <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>Week {activeWeek + 1}</div>
      </div>

      {/* Meal cards */}
      <div style={{ padding: "0 13px", display: "flex", flexDirection: "column", gap: 9 }}>
        {MEAL_KEYS.map(function(mealKey, index) {
          var meal = dayData[mealKey];
          var isOpen = expandedMeal === mealKey;
          return (
            <div key={mealKey} onClick={function() { handleMealToggle(mealKey); }}
              style={{ background: "#fff", borderRadius: 14, border: "1.5px solid " + (isOpen ? "#7cb87c" : "#e8ece8"), overflow: "hidden", cursor: "pointer", boxShadow: isOpen ? "0 2px 16px rgba(124,184,124,0.13)" : "0 1px 4px rgba(0,0,0,0.04)" }}>

              <div style={{ padding: "13px 14px", display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ background: "#1a2e1a", color: "#7cb87c", borderRadius: 8, padding: "5px 8px", fontSize: 9, fontWeight: 700, whiteSpace: "nowrap", minWidth: 50, textAlign: "center", marginTop: 1, flexShrink: 0 }}>
                  {MEAL_TIMES[index]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>{MEAL_LABELS[index]}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.4 }}>{meal[0]}</div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 7 }}>
                    {meal[1].map(function(tag) {
                      var cfg = TAG_CFG[tag] || TAG_CFG["fibre"];
                      return <span key={tag} style={{ background: cfg.bg, color: cfg.color, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 8 }}>{cfg.label}</span>;
                    })}
                  </div>
                </div>
                <div style={{ color: "#bbb", fontSize: 16, flexShrink: 0, marginTop: 2 }}>{isOpen ? "v" : ">"}</div>
              </div>

              {isOpen && (
                <div style={{ padding: "0 14px 14px" }}>
                  <div style={{ background: "#f8fdf8", border: "1px solid #d4e8d4", borderRadius: 10, padding: "11px 13px", marginBottom: meal[2] ? 8 : 0 }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#4a7c4a", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 7 }}>Ingredients and Weights</div>
                    {meal[3].map(function(item, ii) {
                      var isCalRow = item.indexOf("approx.") === 0;
                      return (
                        <div key={ii} style={{ fontSize: isCalRow ? 11 : 12, fontWeight: isCalRow ? 700 : 400, color: isCalRow ? "#2e7d32" : "#333", padding: isCalRow ? "6px 0 0" : "2px 0", marginTop: isCalRow ? 4 : 0, borderTop: isCalRow ? "1px solid #d4e8d4" : "none", display: "flex", alignItems: "center", gap: 6 }}>
                          {!isCalRow && <span style={{ color: "#b0c8b0", fontSize: 8, flexShrink: 0 }}>*</span>}
                          {item}
                        </div>
                      );
                    })}
                  </div>
                  {meal[2] ? (
                    <div style={{ background: "#f6f0ff", border: "1px solid #d8c8f0", borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 11, color: "#5c3d8a", lineHeight: 1.5 }}>Note: {meal[2]}</div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Weekly notes */}
      <div style={{ padding: "18px 13px 0" }}>
        <div style={{ background: "#1a2e1a", borderRadius: 14, padding: "16px" }}>
          <div style={{ fontSize: 11, color: "#7cb87c", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
            Nutritionist Notes - Week {activeWeek + 1}
          </div>
          {WEEK_NOTES[activeWeek].map(function(note, index) {
            var isLast = index === WEEK_NOTES[activeWeek].length - 1;
            return (
              <div key={index} style={{ display: "flex", gap: 10, marginBottom: isLast ? 0 : 10, paddingBottom: isLast ? 0 : 10, borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.07)" }}>
                <p style={{ margin: 0, fontSize: 11, color: "#c8d8c8", lineHeight: 1.55 }}>{note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
