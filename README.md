# SpendWise — JavaScript Foundation

## What SpendWise Does
SpendWise is a personal budgeting web application built as part of the Web Development Fundamentals course on [PLP Academy](https://academy.powerlearnprojectafrica.org/module/6a7d55799bdd17521a677e8a?study=true&week=6a7d55989bdd17521a677f5a&assignment=6a7d559b9bdd17521a677f60). In this JavaScript Foundation stage, SpendWise moves beyond static styling to collect budget and expense figures from the user, compute spending totals and remaining funds, and display a clearly labeled budget summary in the browser console.

## JavaScript Concepts Implemented
- **Script Loading & DOM Readiness:** Linked `script.js` in `index.html` using `defer` and attached a `DOMContentLoaded` listener so the script runs cleanly once the page loads.
- **Variables & Data Types:** Declared constants (`const`) and mutable state variables (`let`) using strings, numbers, and booleans/comparison checks.
- **User Input & Type Conversion:** Gathered budget and expense values through `prompt()` dialogs and converted strings to numbers with `Number()`, guarding against canceled prompts, empty inputs, or non-numeric text (`Number.isNaN()`).
- **Arithmetic & Comparison Logic:** Added expense categories together, subtracted total expenses from the monthly budget to calculate the remaining balance, calculated percentage budget usage, and checked whether spending is `"Within Budget"` or `"Over Budget"`.
- **Functions & Modularity:** Separated input handling, math calculations, currency formatting, and console reporting into focused, reusable functions.

## How Variables Are Used
- `const APP_NAME` and `const CURRENCY` hold constant application metadata (`"SpendWise"` and `"KES"`).
- `let monthlyBudget` stores the user's monthly budget amount (starting with a default of `50000` and updating when a valid positive budget is entered).
- `let housingExpense`, `let foodExpense`, and `let transportExpense` store individual category amounts entered during the prompt flow.
- `let totalExpenses` holds the combined expense total returned by `calculateTotalExpenses()`.
- Local variables inside functions (such as `remainingBalance`, `percentageUsed`, and `status`) hold intermediate calculated values without cluttering global scope.

## How User Input Is Collected
`promptForBudgetAndExpenses()` uses `prompt()` dialogs to ask the user for their monthly budget followed by expenses for Rent/Housing, Food/Groceries, and Transport. Each input passes through `parseNonNegativeNumber()`, which trims whitespace, checks `Number.isNaN()`, rejects negative numbers, and falls back safely to a default value if the user cancels or enters invalid text.

## How Calculations Are Performed
- `calculateTotalExpenses(housing, food, transport)` adds the three expense categories (`housing + food + transport`) to find total spending.
- `calculateRemainingBalance(budget, expenses)` subtracts total expenses from the monthly budget (`budget - expenses`) to show remaining funds or a deficit if negative.
- `calculatePercentageUsed(budget, expenses)` computes `((expenses / budget) * 100)` rounded to one decimal place (returning `0` if `budget` is zero or less).
- `logBudgetReport(budget, expenses)` evaluates `remainingBalance < 0` to classify the state as `"Over Budget"` or `"Within Budget"` and prints each labeled metric via `console.log()`.

## How Functions Help Organize the Code
Breaking the logic into small functions keeps `script.js` clear, readable, and easy to maintain:
- `calculateTotalExpenses()`, `calculateRemainingBalance()`, and `calculatePercentageUsed()` isolate reusable math calculations.
- `formatCurrency()` and `parseNonNegativeNumber()` centralize formatting and input validation so rules aren't duplicated.
- `promptForBudgetAndExpenses()` and `logBudgetReport()` separate user prompts and console output from core calculation logic.
- `runSpendWiseSession()` coordinates a full prompt-and-report run on page load and button clicks.

## Repository Structure
- `index.html` — Page structure and stylesheet/script links.
- `style.css` — Visual styling and layout rules.
- `script.js` — Budgeting variables, prompt input logic, calculation functions, and console summary output.
- `README.md` — Project overview and documentation of the JavaScript implementation.
