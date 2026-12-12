// Setup: the noodles review their repeat customer's working dinner.
const setup = "★☆☆☆☆ Third packet this week, boiled at 2:47 a.m. in the mug from Monday. He calls it 'working dinner.'";
// Kicker: the assignment and dignity share a deadline.
const kicker = "Sir, your assignment is due at nine and so is your dignity.";
const review = `${setup} ${kicker}`;

if (/[\r\n\u0085\u2028\u2029]/u.test(review)) {
  throw new Error("Review must be a single line.");
}
if ([...review].length > 199) {
  throw new Error("Review must be at most 199 characters.");
}

process.stdout.write(review);
