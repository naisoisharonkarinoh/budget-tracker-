// Week 3: Budget tracker logic
// Console-only for now — proving the math and conditional logic work before
// this gets wired up to the page next week.

// ---------------------------------------------------------------------------
// Part 1 — Sample expenses
// ---------------------------------------------------------------------------
const rent = 950;
const groceries = 240;
const utilities = 85;
const diningOut = 130;
const transportation = 60;
const subscriptions = 45;

// Collected so Part 2 and Part 3 can loop over them by label + amount.
const expenses = [
  { label: "Rent", amount: rent },
  { label: "Groceries", amount: groceries },
  { label: "Utilities", amount: utilities },
  { label: "Dining Out", amount: diningOut },
  { label: "Transportation", amount: transportation },
  { label: "Subscriptions", amount: subscriptions },
];

const HIGH_SPENDING_THRESHOLD = 100;

// ---------------------------------------------------------------------------
// Part 2 — Flag high spending
// ---------------------------------------------------------------------------
for (let i = 0; i < expenses.length; i++) {
  const expense = expenses[i];

  if (expense.amount > HIGH_SPENDING_THRESHOLD) {
    console.log(`${expense.label}: $${expense.amount} -- high spending`);
  } else {
    console.log(`${expense.label}: $${expense.amount}`);
  }
}

// ---------------------------------------------------------------------------
// Part 3 — Calculate the total
// ---------------------------------------------------------------------------
let totalExpenses = 0;
for (let i = 0; i < expenses.length; i++) {
  totalExpenses += expenses[i].amount;
}
console.log(`Total expenses: $${totalExpenses}`);

// ---------------------------------------------------------------------------
// Part 4 — Simple budget check
// ---------------------------------------------------------------------------
const monthlyIncome = 2480;

if (totalExpenses > monthlyIncome) {
  const overBy = totalExpenses - monthlyIncome;
  console.log(`Budget status: over budget by $${overBy}`);
} else {
  const remaining = monthlyIncome - totalExpenses;
  console.log(`Budget status: within budget, $${remaining} remaining`);
}
