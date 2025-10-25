# Test Task: Wallet App
- The project should be built with React.js and TypeScript. (Next.js if that's possible)
- Test data should be stored in JSON and loaded by the app from the JSON file.
- Use FontAwesome for icons (logos).
- Include screenshots of each completed screen with the delivered test.

## Task

Only mobile layout is required.
The app should have two screens: TransactionsList and TransactionDetail.

## Criteria

1. UI must is as close as possible to the reference
2. All functional requirements are met
3. The code is following best practices, app builds and works

## TransactionsList

![Transaction List Reference](assets/TransactionListReference.png)

### Card Balance Block
- Maximum card limit: $1500
- Card Balance: random number
- Available: limit minus balance

### No Payment Due Block
- Displays: "You've paid your balance."

### Daily Points Block
- Displays today's points (calculation formula below)

### Latest Transactions Block
• Shows 10 transactions

### Transaction Properties:
- Туре:
  - "Payment" (card top-up; amount displayed with a "+")
  - "Credit" (card expense)
- Amount
- Transaction Name (e.g., IKEA, Target)
- Transaction Description (any text)
- Date:
  - For the last week: display the day name

- Pending:
  - If the transaction is pending, display "Pending" before the description (see the first
transaction)
- Authorized User:
  - If performed by another person, display their name before the date (e.g., for the 1st
and 3rd transactions)
- Icon:
  - For simplicity, use a random dark background + a standard icon from the Icons class

## Calculating Daily Points
- Points depend on the current day of the season (spring, winter, etc.).
- On the first day of the season (e.g., September 1 or December 1), the user gets 2 points.
(Note: October 2 is the 32nd day of autumn.)
- On the second day of the season, the user gets 3 points. (e.g., September 2)
- On the third and subsequent days, the user gets:
- 100% of the points from the day before the previous one, plus
- 60% of the points from the previous day.
- Round the total points. If points exceed 1000, display them in "K" format (e.g., 28745
becomes 29K).
- Example: On September 3, the player gets 60% of September 2's points plus 100% of
September 1's points.

## Transaction Detail

![Transaction Detail Reference](assets/TransactionDetailReference.png)

When clicking on any transaction in the TransactionsList, a screen opens showing ALL the
transaction details from that transaction's card. An example is shown below in the screenshot.
