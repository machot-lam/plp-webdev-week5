// SpendWise — JavaScript Foundation

// 1. Store Application Data (Budget & Expense State)
const APP_NAME = "SpendWise";
const CURRENCY = "KES";

let monthlyBudget = 50000;
let housingExpense = 0;
let foodExpense = 0;
let transportExpense = 0;
let totalExpenses = 0;

// 2. Reusable Calculation & Formatting Functions
function calculateTotalExpenses(housing, food, transport) {
  return housing + food + transport;
}

function calculateRemainingBalance(budget, expenses) {
  return budget - expenses;
}

function calculatePercentageUsed(budget, expenses) {
  if (budget <= 0) {
    return 0;
  }
  return Number(((expenses / budget) * 100).toFixed(1));
}

function formatCurrency(amount) {
  return `${CURRENCY} ${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parseNonNegativeNumber(rawInput, fallbackValue) {
  if (rawInput === null || rawInput.trim() === "") {
    return fallbackValue;
  }
  const parsed = Number(rawInput);
  if (Number.isNaN(parsed) || parsed < 0) {
    return fallbackValue;
  }
  return parsed;
}

// 3. Collect User Input via Prompts
function promptForBudgetAndExpenses() {
  const rawBudget = prompt(
    `${APP_NAME}: Enter your monthly budget (${CURRENCY}):`,
    String(monthlyBudget)
  );
  const nextBudget = parseNonNegativeNumber(rawBudget, monthlyBudget);
  monthlyBudget = nextBudget > 0 ? nextBudget : monthlyBudget;

  const rawHousing = prompt(
    `${APP_NAME}: Enter Rent / Housing expense (${CURRENCY}):`,
    "15000"
  );
  const rawFood = prompt(
    `${APP_NAME}: Enter Food / Groceries expense (${CURRENCY}):`,
    "10000"
  );
  const rawTransport = prompt(
    `${APP_NAME}: Enter Transport expense (${CURRENCY}):`,
    "4000"
  );

  housingExpense = parseNonNegativeNumber(rawHousing, 0);
  foodExpense = parseNonNegativeNumber(rawFood, 0);
  transportExpense = parseNonNegativeNumber(rawTransport, 0);

  totalExpenses = calculateTotalExpenses(
    housingExpense,
    foodExpense,
    transportExpense
  );
}

// 4. Display Clearly Labeled Results in the Browser Console
function logBudgetReport(budget, expenses) {
  const remainingBalance = calculateRemainingBalance(budget, expenses);
  const percentageUsed = calculatePercentageUsed(budget, expenses);
  const status = remainingBalance < 0 ? "Over Budget" : "Within Budget";

  console.log(`========== ${APP_NAME} Budget Summary ==========`);
  console.log("Monthly Budget:    ", formatCurrency(budget));
  console.log("Housing Expense:   ", formatCurrency(housingExpense));
  console.log("Food Expense:      ", formatCurrency(foodExpense));
  console.log("Transport Expense: ", formatCurrency(transportExpense));
  console.log("Total Expenses:    ", formatCurrency(expenses));
  console.log("Remaining Balance: ", formatCurrency(remainingBalance));
  console.log("Budget Used:       ", `${percentageUsed}%`);
  console.log("Budget Status:     ", status);
  console.log("==========================================");
}

// 5. Run on Page Load & Button Click
function runSpendWiseSession() {
  promptForBudgetAndExpenses();
  logBudgetReport(monthlyBudget, totalExpenses);
}

document.addEventListener("DOMContentLoaded", () => {
  console.log(`${APP_NAME} JavaScript loaded successfully.`);
  runSpendWiseSession();

  const runBtn = document.getElementById("run-budget-btn");
  if (runBtn) {
    runBtn.addEventListener("click", runSpendWiseSession);
  }
});
