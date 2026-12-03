import type { BadgeDefinition, BadgeId, BudgetLevel, GameId, Question } from '../types'

export const APP_NAME = 'CoinQuest'
export const APP_VERSION = '0.2.0'
export const REPO_URL = 'https://github.com/SixStringBny/gamified-financial-learning'

export const LEVEL_BASE_XP = 100
export const LEVEL_XP_STEP = 50

export const XP_AWARDS = {
  firstGame: 50,
  generalKnowledgeCorrect: 10,
  generalKnowledgeComplete: 20,
  quickTimeChoiceCorrect: 10,
  quickTimeChoiceSpeedMax: 5,
  quickTimeChoiceComplete: 20,
  budgetLevel: 25,
  budgetBoss: 50,
  badge: 25,
  streak: 10
} as const

export const DEMO_USERNAME = 'demo'
export const DEMO_PASSWORD = 'demo123'

export const BADGES: BadgeDefinition[] = [
  {
    id: 'getting-started',
    name: 'Getting Started!',
    icon: 'coin',
    description:
      'Welcome to the journey! You\u2019ve taken the first determined step by playing your initial mini-game. This badge marks the moment you chose discipline over delay and autonomy over autopilot.',
    hint: 'Play your first mini-game.'
  },
  {
    id: 'all-rounder',
    name: 'All-Rounder',
    icon: 'cube',
    description:
      'You\u2019ve explored every corner of CoinQuest. Knowledge, quick thinking and budgeting \u2014 you refused to specialise in just one kind of smart.',
    hint: 'Play all three mini-games.'
  },
  {
    id: 'on-a-roll',
    name: 'On a Roll',
    icon: 'calendar',
    description:
      'Three days in a row. Small, repeated choices are how money habits are built \u2014 and you\u2019ve proved you can show up for yours.',
    hint: 'Reach a 3-day streak.'
  },
  {
    id: 'rainy-day',
    name: 'Rainy Day',
    icon: 'cloud',
    description:
      'You built a buffer for the unexpected. An emergency fund is quiet confidence: the knowledge that a bad week won\u2019t become a bad year.',
    hint: 'Complete the emergency-fund budget level (level 14).'
  },
  {
    id: 'quick-thinker',
    name: 'Quick Thinker',
    icon: 'gauge',
    description:
      'Under the clock, you made the call. Fast financial decisions still need a cool head \u2014 and you kept yours.',
    hint: 'Score 8 or more in Quick Time Choice.'
  },
  {
    id: 'budget-boss',
    name: 'Budget Boss',
    icon: 'dollar',
    description:
      'Six months, six budgets, one clear habit: every rand has a job. You\u2019ve turned planning into muscle memory.',
    hint: 'Clear all six budget levels.'
  }
]

export const BADGE_BY_ID: Record<BadgeId, BadgeDefinition> = Object.fromEntries(
  BADGES.map((badge) => [badge.id, badge])
) as Record<BadgeId, BadgeDefinition>

export const GAME_LABELS: Record<GameId, string> = {
  generalKnowledge: 'General Knowledge',
  quickTimeChoice: 'Quick Time Choice',
  budget: 'Budget Testing'
}

export const GENERAL_KNOWLEDGE_QUESTIONS: Question[] = [
  {
    id: 'gk-1',
    prompt:
      'Suppose you have R100 in a savings account earning 2% interest per year (compounded annually). After 5 years, how much money would you have in the account?',
    options: ['Exactly R102', 'More than R102', 'Less than R102'],
    correctIndex: 1,
    explanation:
      'Compound interest earns interest on your interest, so after five years you have slightly more than R100 plus five simple 2% payments.'
  },
  {
    id: 'gk-2',
    prompt: 'How much should a typical emergency fund cover?',
    options: ['One week of expenses', 'Three to six months of essential expenses', 'Two years of income'],
    correctIndex: 1,
    explanation:
      'Three to six months of essential expenses gives you time to handle a job loss or big unexpected bill without borrowing.'
  },
  {
    id: 'gk-3',
    prompt: 'What is the best first step when you start a budget?',
    options: ['Track your income and expenses', 'Open a store account', 'Buy shares'],
    correctIndex: 0,
    explanation:
      'You cannot plan money you have not measured. Tracking income and spending shows where every rand actually goes.'
  },
  {
    id: 'gk-4',
    prompt: 'Which of these is a need rather than a want?',
    options: ['Streaming subscription', 'Rent', 'Concert tickets'],
    correctIndex: 1,
    explanation:
      'Rent keeps a roof over your head. The other two are enjoyable, but you can live without them.'
  },
  {
    id: 'gk-5',
    prompt: 'What usually happens if you only pay the minimum on a credit card?',
    options: ['The debt clears faster', 'You pay more interest over a longer time', 'The interest rate drops'],
    correctIndex: 1,
    explanation:
      'Minimum payments mostly cover interest, so the balance lingers and interest keeps building.'
  },
  {
    id: 'gk-6',
    prompt: 'What does inflation do to your money over time?',
    options: ['It buys more', 'It buys less', 'It stays exactly the same'],
    correctIndex: 1,
    explanation:
      'Prices rise over time, so the same amount of money buys fewer goods and services later.'
  },
  {
    id: 'gk-7',
    prompt: 'What does TFSA stand for?',
    options: ['Tax-Free Savings Account', 'Total Financial Savings Amount', 'Taxed Fixed Savings Account'],
    correctIndex: 0,
    explanation:
      'A Tax-Free Savings Account lets your savings grow without tax on the interest or returns, within the annual and lifetime limits.'
  },
  {
    id: 'gk-8',
    prompt: 'If you have extra money to repay debt, which debt should you usually attack first?',
    options: ['The one with the highest interest rate', 'The smallest one, always', 'The newest one'],
    correctIndex: 0,
    explanation:
      'Clearing the highest-interest debt first saves the most money, because that debt grows the fastest.'
  },
  {
    id: 'gk-9',
    prompt: 'On a South African payslip, what is PAYE?',
    options: ['A savings scheme', 'Pay As You Earn income tax', 'A bank fee'],
    correctIndex: 1,
    explanation:
      'PAYE is the income tax your employer deducts and pays over to SARS on your behalf.'
  },
  {
    id: 'gk-10',
    prompt: 'You get a message saying you won a prize but must pay a fee to release it. What is this?',
    options: ['A normal prize process', 'A scam', 'A tax rebate'],
    correctIndex: 1,
    explanation:
      'Legitimate prizes do not ask winners to pay a release fee. Upfront payment requests are a classic scam.'
  },
  {
    id: 'gk-11',
    prompt: 'Why is saving a small amount every month powerful?',
    options: ['It builds a habit and adds up over time', 'It avoids all bank fees', 'It guarantees high returns'],
    correctIndex: 0,
    explanation:
      'Regular saving builds discipline and lets compound growth work on a growing balance.'
  },
  {
    id: 'gk-12',
    prompt: 'Why should you compare bank account fees?',
    options: ['Fees are the same everywhere', 'Small fees can quietly eat a large share of your money', 'Fees only matter to businesses'],
    correctIndex: 1,
    explanation:
      'Monthly fees and transaction charges add up. A cheaper account can save hundreds of rand a year.'
  },
  {
    id: 'gk-13',
    prompt: 'What is the main cost of buying clothes on a store account?',
    options: ['The clothes wear out faster', 'Interest and fees make the total cost higher', 'There is no cost'],
    correctIndex: 1,
    explanation:
      'Buying on credit usually adds interest and admin fees, so you pay more than the ticket price.'
  },
  {
    id: 'gk-14',
    prompt: 'What is the purpose of insurance?',
    options: ['To make everyday purchases cheaper', 'To protect you from large unexpected losses', 'To grow your savings'],
    correctIndex: 1,
    explanation:
      'Insurance trades a small regular payment for protection against a loss you could not easily absorb.'
  },
  {
    id: 'gk-15',
    prompt: 'In the 50/30/20 guideline, what does the 20% usually cover?',
    options: ['Wants', 'Savings and debt repayment', 'Transport'],
    correctIndex: 1,
    explanation:
      'The guideline suggests 50% for needs, 30% for wants and 20% for savings or paying down debt.'
  },
  {
    id: 'gk-16',
    prompt: 'What is the difference between gross and net income?',
    options: ['Gross is before deductions; net is what you take home', 'Gross is after tax; net is before', 'They are the same'],
    correctIndex: 0,
    explanation:
      'Gross income is your pay before tax and deductions. Net income is the amount that actually reaches your account.'
  },
  {
    id: 'gk-17',
    prompt: 'What does diversification mean in investing?',
    options: ['Putting everything in one share', 'Spreading money across different investments', 'Only using one bank'],
    correctIndex: 1,
    explanation:
      'Spreading money reduces the damage any single investment can do if it performs badly.'
  },
  {
    id: 'gk-18',
    prompt: 'An investment promises a guaranteed 30% return with no risk. What should you do?',
    options: ['Invest everything immediately', 'Treat it as a major red flag', 'Borrow money to invest'],
    correctIndex: 1,
    explanation:
      'High guaranteed returns with no risk do not exist. That claim is a common sign of a scam.'
  },
  {
    id: 'gk-19',
    prompt: 'What is the key difference between a debit card and a credit card?',
    options: ['A debit card uses your own money; a credit card borrows money', 'A debit card is only for online shopping', 'A credit card never charges interest'],
    correctIndex: 0,
    explanation:
      'A debit card spends money already in your account. A credit card spends the bank\u2019s money, which you must repay.'
  },
  {
    id: 'gk-20',
    prompt: 'What makes a savings goal easier to reach?',
    options: ['Keeping it vague', 'Making it specific with an amount and a date', 'Never checking your progress'],
    correctIndex: 1,
    explanation:
      'A specific amount and deadline turns a wish into a target you can plan and measure.'
  }
]

export const QUICK_TIME_CHOICE_QUESTIONS: Question[] = [
  {
    id: 'qtc-1',
    prompt:
      'If you put R1 000 in a savings account with 5% annual interest (compounded yearly) and leave it untouched, after 10 years will you have\u2026?',
    options: ['R1 500', '> R1 500', '< R1 500'],
    correctIndex: 1,
    explanation: 'Compound interest pushes the balance above R1 500 over ten years.'
  },
  {
    id: 'qtc-2',
    prompt: 'Which costs more over time: a R5 000 purchase on a 22% credit card, or the same purchase paid in cash?',
    options: ['The credit card', 'Cash', 'They cost the same'],
    correctIndex: 0,
    explanation: 'Interest makes the credit-card purchase cost more than the cash price.'
  },
  {
    id: 'qtc-3',
    prompt: 'If you save R100 every month, how much have you saved after a year (before interest)?',
    options: ['R1 200', 'R1 000', 'R100'],
    correctIndex: 0,
    explanation: 'R100 \u00d7 12 months = R1 200.'
  },
  {
    id: 'qtc-4',
    prompt: 'Because of inflation, R100 in ten years will buy\u2026',
    options: ['More than today', 'Less than today', 'Exactly the same'],
    correctIndex: 1,
    explanation: 'Prices rise, so the same rand buys less in the future.'
  },
  {
    id: 'qtc-5',
    prompt: 'If you only pay the minimum on a credit card, the debt clears\u2026',
    options: ['Faster', 'Slower', 'At the same speed'],
    correctIndex: 1,
    explanation: 'Most of a minimum payment goes to interest, so the balance shrinks slowly.'
  },
  {
    id: 'qtc-6',
    prompt: 'An emergency fund should cover three to six months of essential expenses.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'That buffer gives you time to recover without taking on expensive debt.'
  },
  {
    id: 'qtc-7',
    prompt: 'What is 2% of R500?',
    options: ['R10', 'R25', 'R50'],
    correctIndex: 0,
    explanation: 'R500 \u00d7 0.02 = R10.'
  },
  {
    id: 'qtc-8',
    prompt: 'You spend R50 on takeaways every day. Roughly how much is that in a 30-day month?',
    options: ['R150', 'R1 500', 'R15 000'],
    correctIndex: 1,
    explanation: 'R50 \u00d7 30 = R1 500 a month.'
  },
  {
    id: 'qtc-9',
    prompt: 'A stranger guarantees a 30% return with no risk. This is\u2026',
    options: ['A safe investment', 'A major red flag', 'A normal bank product'],
    correctIndex: 1,
    explanation: 'Guaranteed high returns with no risk are impossible \u2014 it is a scam signal.'
  },
  {
    id: 'qtc-10',
    prompt: 'A phone on a 24-month contract usually costs\u2026 the same phone bought cash.',
    options: ['More than', 'Less than', 'Exactly the same as'],
    correctIndex: 0,
    explanation: 'Contracts bundle interest and fees, so the total is usually higher than cash.'
  },
  {
    id: 'qtc-11',
    prompt: 'Which grows faster over time?',
    options: ['Simple interest', 'Compound interest', 'Neither, they are equal'],
    correctIndex: 1,
    explanation: 'Compound interest earns interest on interest, so it accelerates.'
  },
  {
    id: 'qtc-12',
    prompt: 'R200 at 10% simple interest per year. After 2 years you have\u2026',
    options: ['R220', 'R240', 'R400'],
    correctIndex: 1,
    explanation: 'R200 + (R200 \u00d7 10% \u00d7 2) = R240.'
  },
  {
    id: 'qtc-13',
    prompt: 'A budget surplus means\u2026',
    options: ['Income is greater than expenses', 'Expenses are greater than income', 'You have no savings'],
    correctIndex: 0,
    explanation: 'Surplus means you spent less than you earned.'
  },
  {
    id: 'qtc-14',
    prompt: 'Paying accounts on time usually\u2026 your credit score.',
    options: ['Improves', 'Worsens', 'Has no effect on'],
    correctIndex: 0,
    explanation: 'A consistent payment history is one of the strongest positive signals.'
  },
  {
    id: 'qtc-15',
    prompt: 'A store card charging 20% interest is\u2026',
    options: ['Cheap borrowing', 'Expensive borrowing', 'Interest-free'],
    correctIndex: 1,
    explanation: '20% is expensive compared with most savings rates \u2014 debt at that rate grows quickly.'
  },
  {
    id: 'qtc-16',
    prompt: 'Money in a Tax-Free Savings Account grows without tax on the returns.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'That is exactly what the tax-free wrapper is for, within the contribution limits.'
  },
  {
    id: 'qtc-17',
    prompt: 'Which should be paid first?',
    options: ['Wants', 'Needs', 'Neither'],
    correctIndex: 1,
    explanation: 'Cover essentials first, then wants, then extra savings.'
  },
  {
    id: 'qtc-18',
    prompt: 'A forgotten debit order can push your account into an overdraft.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'Debit orders come off automatically, whether or not you have planned for them.'
  },
  {
    id: 'qtc-19',
    prompt: 'What is R0,50 + R0,50?',
    options: ['R1', 'R0,10', 'R2'],
    correctIndex: 0,
    explanation: 'Two fifty-cent coins make one rand.'
  },
  {
    id: 'qtc-20',
    prompt: 'Is R100 received today worth more or less than R100 received in a year?',
    options: ['More today', 'More in a year', 'Exactly the same'],
    correctIndex: 0,
    explanation: 'Money today can be saved or invested, so it is worth more than the same amount later.'
  }
]

export const BUDGET_LEVELS: BudgetLevel[] = [
  {
    id: 11,
    title: 'First Salary',
    blurb: 'Your first proper paycheque. Cover the basics and put something away before it disappears.',
    income: 8500,
    fixed: [
      { label: 'Rent', amount: 3500 },
      { label: 'Transport', amount: 1200 },
      { label: 'Data', amount: 300 },
      { label: 'Electricity', amount: 400 }
    ],
    flexible: [
      { key: 'food', name: 'Food', minimum: 1200 },
      { key: 'fun', name: 'Fun', minimum: 300 },
      { key: 'clothing', name: 'Clothing', minimum: 200 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'Every category has a minimum. Fill all of them, then put at least R100 into Savings.'
  },
  {
    id: 12,
    title: 'Groceries & Home',
    blurb: 'The month is longer than the money. Plan the groceries before the takeaways.',
    income: 7200,
    fixed: [
      { label: 'Rent', amount: 3200 },
      { label: 'Transport', amount: 900 },
      { label: 'Electricity', amount: 350 },
      { label: 'Phone', amount: 250 }
    ],
    flexible: [
      { key: 'food', name: 'Groceries', minimum: 1000 },
      { key: 'household', name: 'Household', minimum: 400 },
      { key: 'fun', name: 'Fun', minimum: 200 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'Household costs count too. Cover the minimums and keep R100 for Savings.'
  },
  {
    id: 13,
    title: 'Getting Around',
    blurb: 'Transport is eating the budget. Make the trade-offs visible.',
    income: 9500,
    fixed: [
      { label: 'Rent', amount: 3800 },
      { label: 'Transport', amount: 1400 },
      { label: 'Electricity', amount: 400 },
      { label: 'Phone', amount: 450 }
    ],
    flexible: [
      { key: 'food', name: 'Food', minimum: 1300 },
      { key: 'fun', name: 'Fun', minimum: 400 },
      { key: 'clothing', name: 'Clothing', minimum: 250 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'You are on level 13. Keep the essentials above their minimums and protect R100 of savings.'
  },
  {
    id: 14,
    title: 'Rainy Day',
    blurb: 'A quiet month \u2014 the perfect time to build the buffer you will need later.',
    income: 8000,
    fixed: [
      { label: 'Rent', amount: 3000 },
      { label: 'Transport', amount: 1000 },
      { label: 'Electricity', amount: 300 },
      { label: 'Phone', amount: 350 }
    ],
    flexible: [
      { key: 'food', name: 'Food', minimum: 1100 },
      { key: 'health', name: 'Health', minimum: 300 },
      { key: 'fun', name: 'Fun', minimum: 250 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'Health is an essential. Clear this level to earn the Rainy Day badge.'
  },
  {
    id: 15,
    title: 'Debt Detour',
    blurb: 'A repayment is due. Honour it without wrecking the rest of the month.',
    income: 11000,
    fixed: [
      { label: 'Rent', amount: 4000 },
      { label: 'Transport', amount: 1500 },
      { label: 'Electricity', amount: 700 },
      { label: 'Phone', amount: 300 }
    ],
    flexible: [
      { key: 'food', name: 'Food', minimum: 1400 },
      { key: 'debt', name: 'Debt repayment', minimum: 1200 },
      { key: 'fun', name: 'Fun', minimum: 300 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'Debt repayment is not optional this month. Keep it above R1 200 and still save R100.'
  },
  {
    id: 16,
    title: 'Boss Month',
    blurb: 'Everything at once. This is the month that proves the habit.',
    income: 12500,
    fixed: [
      { label: 'Rent', amount: 4500 },
      { label: 'Transport', amount: 1600 },
      { label: 'Electricity', amount: 800 },
      { label: 'Phone', amount: 400 }
    ],
    flexible: [
      { key: 'food', name: 'Food', minimum: 1600 },
      { key: 'debt', name: 'Debt repayment', minimum: 800 },
      { key: 'emergency', name: 'Emergency fund', minimum: 500 },
      { key: 'fun', name: 'Fun', minimum: 300 }
    ],
    savingsKey: 'savings',
    savingsTarget: 100,
    hint: 'Five jobs for one paycheque. Cover every minimum, assign every rand and save R100 to become Budget Boss.'
  }
]

export const BUDGET_LEVEL_BY_ID = new Map(BUDGET_LEVELS.map((level) => [level.id, level]))
