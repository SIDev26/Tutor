export type Strand = "NSO" | "FR" | "AR" | "M" | "GR" | "DP";
export type Phase = "P0" | "P1";
export type Family =
  | "probe"
  | "add"
  | "sub"
  | "mul"
  | "div"
  | "place"
  | "compare"
  | "round"
  | "fraction"
  | "fraction_like"
  | "fraction_unlike"
  | "fraction_mul"
  | "fraction_div"
  | "decimal"
  | "true_false"
  | "pattern"
  | "even_odd"
  | "time"
  | "money"
  | "measure"
  | "geometry"
  | "data"
  | "area"
  | "perimeter"
  | "volume"
  | "order_ops"
  | "expression";

export type Benchmark = {
  code: string;
  grade: number;
  strand: Strand;
  title: string;
  childTitle: string;
  prereqs: string[];
  family: Family;
  phase: Phase;
};

type Row = [string, string, string, string, Family];

const ROWS: Row[] = [
  ["MA.K.NSO.1.1", "Count up to 20 objects", "Count the objects", "", "probe"],
  ["MA.K.NSO.1.2", "Count out a number of objects", "Count out objects", "MA.K.NSO.1.1", "probe"],
  ["MA.K.NSO.1.3", "Ordinal positions first to fifth", "First through fifth", "MA.K.NSO.1.1", "probe"],
  ["MA.K.NSO.1.4", "Compare groups up to 20", "Which group has more", "MA.K.NSO.1.1", "compare"],
  ["MA.K.NSO.2.1", "Count to 100 by ones and tens", "Count on", "MA.K.NSO.1.1", "pattern"],
  ["MA.K.NSO.2.2", "Teen numbers as a ten and ones", "Ten and some ones", "MA.K.NSO.1.1,MA.K.NSO.2.1", "probe"],
  ["MA.K.NSO.2.3", "Order numbers 0–20", "Where is the number", "MA.K.NSO.2.1", "compare"],
  ["MA.K.NSO.3.1", "Explore addition and subtraction within 10", "Put together and take away", "MA.K.NSO.1.1", "add"],
  ["MA.K.NSO.3.2", "Add and subtract within 10", "Facts within 10", "MA.K.NSO.3.1", "probe"],
  ["MA.K.AR.1.1", "Partners that make 10", "Make 10", "MA.K.NSO.3.2", "probe"],
  ["MA.K.AR.1.2", "Ways to make a number to 10", "Ways to make a number", "MA.K.NSO.3.1", "add"],
  ["MA.K.AR.1.3", "Add and subtract stories within 10", "Story within 10", "MA.K.NSO.3.2", "add"],
  ["MA.K.AR.2.1", "Tell if an equation is true", "True or not true", "MA.K.NSO.3.1", "true_false"],
  ["MA.K.M.1.1", "Name length, volume, or weight", "What we can measure", "", "measure"],
  ["MA.K.M.1.2", "Compare two objects", "Which is longer", "MA.K.M.1.1", "measure"],
  ["MA.K.M.1.3", "Measure with nonstandard units", "Count the units", "MA.K.M.1.2,MA.K.NSO.1.1", "measure"],
  ["MA.K.GR.1.1", "Name 2D and 3D figures", "Name the shape", "", "geometry"],
  ["MA.K.GR.1.2", "Sort 2D figures", "Sort flat shapes", "MA.K.GR.1.1", "geometry"],
  ["MA.K.GR.1.3", "Sort 3D figures", "Sort solid shapes", "MA.K.GR.1.1", "geometry"],
  ["MA.K.GR.1.4", "Match objects to figures", "Shape of the object", "MA.K.GR.1.1", "geometry"],
  ["MA.K.GR.1.5", "Combine shapes", "Build a shape", "MA.K.GR.1.1", "geometry"],
  ["MA.K.DP.1.1", "Sort and compare counts", "Sort and count", "MA.K.NSO.1.4", "data"],
  ["MA.1.NSO.1.1", "Count within 120 and skip count", "Skip count", "MA.K.NSO.2.1", "pattern"],
  ["MA.1.NSO.1.2", "Read and write numbers to 100", "Write the number", "MA.K.NSO.2.2", "place"],
  ["MA.1.NSO.1.3", "Tens and ones", "Tens and ones", "MA.K.NSO.2.2", "probe"],
  ["MA.1.NSO.1.4", "Compare numbers to 100", "Compare to 100", "MA.K.NSO.2.3,MA.1.NSO.1.3", "compare"],
  ["MA.1.NSO.2.1", "Addition facts to 10", "Facts to 10", "MA.K.NSO.3.2", "probe"],
  ["MA.1.NSO.2.2", "Add and subtract within 20", "Within 20", "MA.1.NSO.2.1", "probe"],
  ["MA.1.NSO.2.3", "One more, one less, ten more, ten less", "More or less", "MA.1.NSO.1.3", "add"],
  ["MA.1.NSO.2.4", "Add a two-digit and a one-digit number", "Add a one-digit number", "MA.1.NSO.2.2,MA.1.NSO.1.3", "add"],
  ["MA.1.NSO.2.5", "Subtract a one-digit number", "Subtract a one-digit number", "MA.1.NSO.2.4", "sub"],
  ["MA.1.FR.1.1", "Halves and fourths", "Halves and fourths", "MA.K.GR.1.5", "fraction"],
  ["MA.1.AR.1.1", "Add three numbers", "Add three numbers", "MA.1.NSO.2.2", "add"],
  ["MA.1.AR.1.2", "Stories within 20", "Story within 20", "MA.1.NSO.2.2", "add"],
  ["MA.1.AR.2.1", "Subtraction as a missing addend", "Missing addend", "MA.1.NSO.2.2", "add"],
  ["MA.1.AR.2.2", "True or not true equations", "True or not true", "MA.K.AR.2.1", "true_false"],
  ["MA.1.AR.2.3", "Unknown in any position", "Find the missing number", "MA.1.AR.2.1", "add"],
  ["MA.1.M.1.1", "Measure to the nearest inch or centimeter", "Read the ruler", "MA.K.M.1.3", "measure"],
  ["MA.1.M.1.2", "Order three lengths", "Order the lengths", "MA.1.M.1.1", "measure"],
  ["MA.1.M.2.1", "Time to the hour and half-hour", "Read the clock", "MA.K.NSO.2.1", "time"],
  ["MA.1.M.2.2", "Name coins and their values", "Coin values", "MA.K.NSO.1.1", "money"],
  ["MA.1.M.2.3", "Count coins and bills", "Count the money", "MA.1.M.2.2,MA.1.NSO.1.1", "money"],
  ["MA.1.GR.1.1", "Sort figures by attributes", "Sort the shapes", "MA.K.GR.1.2", "geometry"],
  ["MA.1.GR.1.2", "Sketch figures from attributes", "How many sides", "MA.1.GR.1.1", "geometry"],
  ["MA.1.GR.1.3", "Compose and decompose figures", "Build the figure", "MA.K.GR.1.5", "geometry"],
  ["MA.1.GR.1.4", "Shape parts of objects", "Find the shape part", "MA.1.GR.1.1", "geometry"],
  ["MA.1.DP.1.1", "Tallies and pictographs", "Make a graph", "MA.K.DP.1.1", "data"],
  ["MA.1.DP.1.2", "Read tallies and pictographs", "Read the graph", "MA.1.DP.1.1", "data"],
  ["MA.2.NSO.1.1", "Read and write numbers to 1,000", "Numbers to 1,000", "MA.1.NSO.1.2", "place"],
  ["MA.2.NSO.1.2", "Hundreds, tens, and ones", "Build a three-digit number", "MA.1.NSO.1.3", "place"],
  ["MA.2.NSO.1.3", "Compare numbers to 1,000", "Compare to 1,000", "MA.1.NSO.1.4,MA.2.NSO.1.2", "compare"],
  ["MA.2.NSO.1.4", "Round to the nearest 10", "Round to the nearest 10", "MA.1.NSO.1.4", "round"],
  ["MA.2.NSO.2.1", "Addition and subtraction facts to 20", "Facts to 20", "MA.1.NSO.2.2", "add"],
  ["MA.2.NSO.2.2", "10 or 100 more or less", "10 or 100 more", "MA.1.NSO.2.3,MA.2.NSO.1.2", "place"],
  ["MA.2.NSO.2.3", "Add and subtract within 100", "Within 100", "MA.1.NSO.2.4,MA.1.NSO.2.5,MA.2.NSO.2.1", "add"],
  ["MA.2.NSO.2.4", "Add and subtract within 1,000", "Within 1,000", "MA.2.NSO.2.3,MA.2.NSO.1.2", "add"],
  ["MA.2.FR.1.1", "Halves, thirds, and fourths", "Name the equal parts", "MA.1.FR.1.1", "fraction"],
  ["MA.2.FR.1.2", "Partition a rectangle two ways", "Equal parts two ways", "MA.2.FR.1.1", "fraction"],
  ["MA.2.AR.1.1", "One- and two-step add and subtract stories", "Two-step story", "MA.1.AR.1.2,MA.2.NSO.2.3", "add"],
  ["MA.2.AR.2.1", "True or not true add and subtract equations", "True or not true", "MA.1.AR.2.2", "true_false"],
  ["MA.2.AR.2.2", "Unknown in an add or subtract equation", "Missing number", "MA.1.AR.2.3", "add"],
  ["MA.2.AR.3.1", "Even and odd numbers", "Even or odd", "MA.2.NSO.2.1", "even_odd"],
  ["MA.2.AR.3.2", "Arrays and equal groups", "Rows and columns", "MA.2.AR.3.1", "mul"],
  ["MA.2.M.1.1", "Measure length in customary and metric units", "Choose the length", "MA.1.M.1.1", "measure"],
  ["MA.2.M.1.2", "Difference of two lengths", "How much longer", "MA.2.M.1.1,MA.2.NSO.2.3", "measure"],
  ["MA.2.M.1.3", "One- and two-step length problems", "Length story", "MA.2.M.1.2,MA.2.AR.1.1", "measure"],
  ["MA.2.M.2.1", "Tell time to 5 minutes", "Read the clock", "MA.1.M.2.1", "time"],
  ["MA.2.M.2.2", "Money stories", "Count the money", "MA.1.M.2.3,MA.2.AR.1.1", "money"],
  ["MA.2.GR.1.1", "Name polygons", "Name the polygon", "MA.1.GR.1.2", "geometry"],
  ["MA.2.GR.1.2", "Sort figures by sides and vertices", "Sort by sides", "MA.1.GR.1.1", "geometry"],
  ["MA.2.GR.1.3", "Lines of symmetry", "The fold line", "MA.2.GR.1.1", "geometry"],
  ["MA.2.GR.2.1", "Explore perimeter", "Walk the outside", "MA.2.NSO.2.1", "perimeter"],
  ["MA.2.GR.2.2", "Perimeter of a polygon", "Add the sides", "MA.2.GR.2.1,MA.2.NSO.2.3", "perimeter"],
  ["MA.2.DP.1.1", "Make data displays", "Make the graph", "MA.1.DP.1.1", "data"],
  ["MA.2.DP.1.2", "Read data and solve", "Read the graph", "MA.2.DP.1.1,MA.2.NSO.2.3", "data"],
  ["MA.3.NSO.1.1", "Read and write numbers to 10,000", "Numbers to 10,000", "MA.2.NSO.1.1", "place"],
  ["MA.3.NSO.1.2", "Compose four-digit numbers", "Thousands, hundreds, tens, ones", "MA.2.NSO.1.2", "place"],
  ["MA.3.NSO.1.3", "Compare numbers to 10,000", "Compare to 10,000", "MA.2.NSO.1.3", "compare"],
  ["MA.3.NSO.1.4", "Round to the nearest 10 or 100", "Round the number", "MA.2.NSO.1.4", "round"],
  ["MA.3.NSO.2.1", "Add and subtract multi-digit numbers", "Add and subtract big numbers", "MA.2.NSO.2.4", "add"],
  ["MA.3.NSO.2.2", "Explore multiplication and division", "Equal groups", "MA.2.AR.3.2", "mul"],
  ["MA.3.NSO.2.3", "Multiply by 10 or 100", "Tens and hundreds", "MA.3.NSO.2.2,MA.2.NSO.1.2", "mul"],
  ["MA.3.NSO.2.4", "Multiplication and division facts", "Facts within 144", "MA.3.NSO.2.2", "mul"],
  ["MA.3.FR.1.1", "Unit fractions", "One equal part", "MA.2.FR.1.1", "fraction"],
  ["MA.3.FR.1.2", "Fractions as unit fractions counted", "Count the parts", "MA.3.FR.1.1", "fraction"],
  ["MA.3.FR.1.3", "Read and write fractions", "Name the fraction", "MA.3.FR.1.2", "fraction"],
  ["MA.3.FR.2.1", "Compare fractions with the same top or bottom", "Which fraction is larger", "MA.3.FR.1.2", "fraction"],
  ["MA.3.FR.2.2", "Equivalent fractions", "Same amount, different name", "MA.3.FR.1.2", "fraction"],
  ["MA.3.AR.1.1", "Break apart a multiplication", "Split the rectangle", "MA.3.NSO.2.4", "mul"],
  ["MA.3.AR.1.2", "Stories with all four operations", "Choose the operation", "MA.2.AR.1.1,MA.3.NSO.2.4", "mul"],
  ["MA.3.AR.2.1", "Division as a missing factor", "Missing factor", "MA.3.NSO.2.2", "div"],
  ["MA.3.AR.2.2", "True or not true multiplication equations", "True or not true", "MA.2.AR.2.1,MA.3.NSO.2.4", "true_false"],
  ["MA.3.AR.2.3", "Unknown in a multiplication equation", "Missing number", "MA.3.AR.2.1", "mul"],
  ["MA.3.AR.3.1", "Even or odd to 1,000", "Even or odd", "MA.2.AR.3.1", "even_odd"],
  ["MA.3.AR.3.2", "Multiples of a one-digit number", "Is it a multiple", "MA.3.NSO.2.4", "mul"],
  ["MA.3.AR.3.3", "Number patterns", "What comes next", "MA.2.NSO.2.1,MA.3.NSO.2.2", "pattern"],
  ["MA.3.M.1.1", "Choose a measurement tool", "Which tool", "MA.2.M.1.1", "measure"],
  ["MA.3.M.1.2", "Measurement stories", "Measurement story", "MA.3.M.1.1,MA.3.AR.1.2", "measure"],
  ["MA.3.M.2.1", "Time to the minute", "Read the clock", "MA.2.M.2.1", "time"],
  ["MA.3.M.2.2", "Elapsed time", "How much time passed", "MA.3.M.2.1,MA.3.NSO.2.1", "time"],
  ["MA.3.GR.1.1", "Points, lines, and parallel lines", "Name the line", "MA.2.GR.1.2", "geometry"],
  ["MA.3.GR.1.2", "Quadrilaterals", "Name the quadrilateral", "MA.2.GR.1.1", "geometry"],
  ["MA.3.GR.1.3", "Lines of symmetry", "The fold line", "MA.2.GR.1.3", "geometry"],
  ["MA.3.GR.2.1", "Area with unit squares", "Count the squares", "MA.2.GR.2.1,MA.3.NSO.2.2", "area"],
  ["MA.3.GR.2.2", "Area of a rectangle", "Length times width", "MA.3.GR.2.1,MA.3.NSO.2.4", "area"],
  ["MA.3.GR.2.3", "Perimeter and area", "Outside and inside", "MA.3.GR.2.2,MA.2.GR.2.2", "area"],
  ["MA.3.GR.2.4", "Composite rectangle area", "Split the shape", "MA.3.GR.2.3", "area"],
  ["MA.3.DP.1.1", "Scaled graphs and line plots", "Make the graph", "MA.2.DP.1.1", "data"],
  ["MA.3.DP.1.2", "Read scaled graphs", "Read the graph", "MA.3.DP.1.1,MA.3.AR.1.2", "data"],
  ["MA.4.NSO.1.1", "A digit moves one place", "Ten times the place", "MA.3.NSO.1.2", "place"],
  ["MA.4.NSO.1.2", "Read and write numbers to 1,000,000", "Numbers to one million", "MA.3.NSO.1.1", "place"],
  ["MA.4.NSO.1.3", "Compare numbers to 1,000,000", "Compare big numbers", "MA.3.NSO.1.3", "compare"],
  ["MA.4.NSO.1.4", "Round to 10, 100, or 1,000", "Round the number", "MA.3.NSO.1.4", "round"],
  ["MA.4.NSO.1.5", "Compare decimals to hundredths", "Compare decimals", "MA.3.FR.2.1,MA.4.NSO.1.3", "decimal"],
  ["MA.4.NSO.2.1", "Multiplication facts to 12", "Facts to 12", "MA.3.NSO.2.4", "mul"],
  ["MA.4.NSO.2.2", "Multiply up to 3 digits by 2 digits", "Multiply bigger numbers", "MA.3.AR.1.1,MA.4.NSO.2.1", "mul"],
  ["MA.4.NSO.2.3", "2-digit by 2-digit multiplication", "Two-digit times two-digit", "MA.4.NSO.2.2", "mul"],
  ["MA.4.NSO.2.4", "Divide by one digit", "Divide", "MA.4.NSO.2.1,MA.3.NSO.2.1", "div"],
  ["MA.4.NSO.2.5", "Estimate products and quotients", "Choose a reasonable estimate", "MA.4.NSO.1.4,MA.4.NSO.2.2", "round"],
  ["MA.4.NSO.2.6", "One tenth or hundredth more or less", "A little more or less", "MA.4.NSO.1.5", "decimal"],
  ["MA.4.NSO.2.7", "Add and subtract decimals", "Add decimals", "MA.4.NSO.2.6,MA.3.NSO.2.1", "decimal"],
  ["MA.4.FR.1.1", "Tenths as hundredths", "Tenths and hundredths", "MA.3.FR.2.2", "fraction"],
  ["MA.4.FR.1.2", "Fractions and decimals", "Fraction or decimal", "MA.4.FR.1.1", "decimal"],
  ["MA.4.FR.1.3", "Equivalent fractions, including greater than 1", "Another name for the fraction", "MA.3.FR.2.2", "fraction"],
  ["MA.4.FR.1.4", "Compare fractions with different denominators", "Which fraction is larger", "MA.3.FR.2.1,MA.4.FR.1.3", "fraction"],
  ["MA.4.FR.2.1", "Decompose a fraction", "Split the fraction", "MA.3.FR.1.2", "fraction_like"],
  ["MA.4.FR.2.2", "Add and subtract like fractions", "Add like fractions", "MA.4.FR.2.1,MA.3.NSO.2.1", "fraction_like"],
  ["MA.4.FR.2.3", "Add tenths and hundredths", "Add tenths and hundredths", "MA.4.FR.1.1,MA.4.FR.2.2", "fraction_like"],
  ["MA.4.FR.2.4", "Multiply a fraction by a whole number", "Groups of a fraction", "MA.3.NSO.2.2,MA.4.FR.2.1", "fraction_mul"],
  ["MA.4.AR.1.1", "Multiplication and division stories", "Story with a remainder", "MA.4.NSO.2.4,MA.3.AR.1.2", "div"],
  ["MA.4.AR.1.2", "Stories with like fractions", "Fraction story", "MA.4.FR.2.2", "fraction_like"],
  ["MA.4.AR.1.3", "Stories multiplying a fraction", "Fraction groups story", "MA.4.FR.2.4", "fraction_mul"],
  ["MA.4.AR.2.1", "True or not true with four operations", "True or not true", "MA.3.AR.2.2", "true_false"],
  ["MA.4.AR.2.2", "Equations with a letter", "Write the equation", "MA.3.AR.2.3", "expression"],
  ["MA.4.AR.3.1", "Factor pairs and prime numbers", "Factor pairs", "MA.4.NSO.2.1", "mul"],
  ["MA.4.AR.3.2", "Patterns from a rule", "Extend the pattern", "MA.3.AR.3.3", "pattern"],
  ["MA.4.M.1.1", "Measure with fractional scales", "Read the scale", "MA.3.M.1.1", "measure"],
  ["MA.4.M.1.2", "Convert units", "Convert the unit", "MA.4.M.1.1,MA.4.NSO.2.2", "measure"],
  ["MA.4.M.2.1", "Distance and time stories", "Time and distance", "MA.3.M.2.2,MA.4.AR.1.1", "time"],
  ["MA.4.M.2.2", "Money stories with decimals", "Money story", "MA.2.M.2.2,MA.4.NSO.2.7", "money"],
  ["MA.4.GR.1.1", "Classify angles", "What kind of angle", "MA.3.GR.1.1", "geometry"],
  ["MA.4.GR.1.2", "Measure angles", "How many degrees", "MA.4.GR.1.1", "geometry"],
  ["MA.4.GR.1.3", "Unknown angle measures", "Find the missing angle", "MA.4.GR.1.2", "geometry"],
  ["MA.4.GR.2.1", "Perimeter and area with an unknown side", "Find the missing side", "MA.3.GR.2.3,MA.4.NSO.2.4", "area"],
  ["MA.4.GR.2.2", "Same perimeter, different area", "Perimeter and area", "MA.4.GR.2.1,MA.4.AR.3.1", "area"],
  ["MA.4.DP.1.1", "Line plots and stem-and-leaf", "Show the data", "MA.3.DP.1.1", "data"],
  ["MA.4.DP.1.2", "Mode, median, and range", "Mode, median, range", "MA.4.DP.1.1", "data"],
  ["MA.4.DP.1.3", "Problems with numerical data", "Use the data", "MA.4.DP.1.2,MA.4.AR.1.2", "data"],
  ["MA.5.NSO.1.1", "Digit value through thousandths", "Move the digit", "MA.4.NSO.1.1,MA.4.NSO.1.5", "place"],
  ["MA.5.NSO.1.2", "Read and write decimals to thousandths", "Decimals to thousandths", "MA.4.FR.1.2", "decimal"],
  ["MA.5.NSO.1.3", "Compose decimals to thousandths", "Build the decimal", "MA.5.NSO.1.2,MA.4.NSO.1.2", "decimal"],
  ["MA.5.NSO.1.4", "Compare decimals to thousandths", "Compare decimals", "MA.4.NSO.1.5", "decimal"],
  ["MA.5.NSO.1.5", "Round decimals", "Round the decimal", "MA.5.NSO.1.4,MA.4.NSO.1.4", "decimal"],
  ["MA.5.NSO.2.1", "Multiply multi-digit whole numbers", "Multiply multi-digit numbers", "MA.4.NSO.2.3", "mul"],
  ["MA.5.NSO.2.2", "Divide by two digits", "Divide by two digits", "MA.4.NSO.2.4,MA.5.NSO.2.1", "div"],
  ["MA.5.NSO.2.3", "Add and subtract decimals to thousandths", "Add and subtract decimals", "MA.4.NSO.2.7", "decimal"],
  ["MA.5.NSO.2.4", "Estimate decimal products and quotients", "Estimate the decimal", "MA.4.NSO.2.5,MA.5.NSO.1.5", "decimal"],
  ["MA.5.NSO.2.5", "Multiply or divide by one tenth or hundredth", "Shift the decimal", "MA.5.NSO.1.1", "decimal"],
  ["MA.5.FR.1.1", "Division as a fraction", "Write the division as a fraction", "MA.4.NSO.2.4,MA.3.FR.1.2", "fraction"],
  ["MA.5.FR.2.1", "Add and subtract unlike fractions", "Add unlike fractions", "MA.4.FR.2.2,MA.4.FR.1.3", "fraction_unlike"],
  ["MA.5.FR.2.2", "Multiply a fraction by a fraction", "Fraction times fraction", "MA.4.FR.2.4", "fraction_mul"],
  ["MA.5.FR.2.3", "Predict the size of a product", "Will the product be smaller", "MA.5.FR.2.2", "fraction_mul"],
  ["MA.5.FR.2.4", "Divide unit fractions and whole numbers", "Share the fraction", "MA.5.FR.2.2,MA.5.FR.1.1", "fraction_div"],
  ["MA.5.AR.1.1", "Multi-step stories", "Multi-step story", "MA.4.AR.1.1,MA.5.NSO.2.2", "div"],
  ["MA.5.AR.1.2", "Fraction operation stories", "Fraction story", "MA.5.FR.2.1,MA.5.FR.2.2,MA.4.AR.1.3", "fraction_unlike"],
  ["MA.5.AR.1.3", "Stories dividing unit fractions", "Division story", "MA.5.FR.2.4", "fraction_div"],
  ["MA.5.AR.2.1", "Match words and expressions", "Which expression", "MA.4.AR.2.2", "expression"],
  ["MA.5.AR.2.2", "Order of operations", "Evaluate the expression", "MA.5.AR.2.1,MA.4.NSO.2.1", "order_ops"],
  ["MA.5.AR.2.3", "True or not true equations", "True or not true", "MA.4.AR.2.1", "true_false"],
  ["MA.5.AR.2.4", "Equations with a variable", "Write the equation", "MA.4.AR.2.2", "expression"],
  ["MA.5.AR.3.1", "A rule for a pattern", "The rule", "MA.4.AR.3.2", "pattern"],
  ["MA.5.AR.3.2", "Input-output tables", "Fill the table", "MA.5.AR.3.1", "pattern"],
  ["MA.5.M.1.1", "Convert units in multi-step problems", "Convert and solve", "MA.4.M.1.2,MA.5.AR.1.1", "measure"],
  ["MA.5.M.2.1", "Multi-step money problems", "Money story", "MA.4.M.2.2,MA.5.NSO.2.3", "money"],
  ["MA.5.GR.1.1", "Classify triangles and quadrilaterals", "Classify the shape", "MA.3.GR.1.2", "geometry"],
  ["MA.5.GR.1.2", "Classify 3D figures", "Name the solid", "MA.1.GR.1.1", "geometry"],
  ["MA.5.GR.2.1", "Area with fractional sides", "Fractional side lengths", "MA.4.GR.2.1,MA.5.FR.2.2", "area"],
  ["MA.5.GR.3.1", "Volume with unit cubes", "Count the cubes", "MA.3.GR.2.1", "volume"],
  ["MA.5.GR.3.2", "Volume formula", "Length times width times height", "MA.5.GR.3.1,MA.5.NSO.2.1", "volume"],
  ["MA.5.GR.3.3", "Volume problems", "Find the volume", "MA.5.GR.3.2", "volume"],
  ["MA.5.GR.4.1", "Plot points in the first quadrant", "Plot the point", "MA.2.NSO.1.3", "geometry"],
  ["MA.5.GR.4.2", "Use the coordinate plane", "Read the point", "MA.5.GR.4.1", "geometry"],
  ["MA.5.DP.1.1", "Line graphs and line plots", "Show the data", "MA.4.DP.1.1", "data"],
  ["MA.5.DP.1.2", "Mean, mode, median, or range", "Find the mean", "MA.4.DP.1.2", "data"],
];

function gradeOf(code: string): number {
  const mark = code.split(".")[1] ?? "0";
  return mark === "K" ? 0 : Number(mark);
}

function strandOf(code: string): Strand {
  return code.split(".")[2] as Strand;
}

export const BENCHMARKS: Benchmark[] = ROWS.map(([code, title, childTitle, prereqText, family]) => ({
  code,
  grade: gradeOf(code),
  strand: strandOf(code),
  title,
  childTitle,
  prereqs: prereqText ? prereqText.split(",") : [],
  family,
  phase: gradeOf(code) <= 1 ? "P1" : "P0",
}));

export const BENCHMARK_BY_CODE = new Map(BENCHMARKS.map((skill) => [skill.code, skill]));

export const K1_PROBE = [
  "MA.K.NSO.1.1",
  "MA.K.NSO.2.2",
  "MA.K.NSO.3.2",
  "MA.K.AR.1.1",
  "MA.1.NSO.1.3",
  "MA.1.NSO.2.1",
  "MA.1.NSO.2.2",
] as const;

export const WORLDS: { strand: Strand; name: string }[] = [
  { strand: "NSO", name: "Number Peaks" },
  { strand: "FR", name: "Fraction Falls" },
  { strand: "AR", name: "Pattern Path" },
  { strand: "M", name: "Measure Meadow" },
  { strand: "GR", name: "Shape Studio" },
  { strand: "DP", name: "Data Dock" },
];

export function benchmarksForGrade(grade: number): Benchmark[] {
  return BENCHMARKS.filter((skill) => skill.grade === grade);
}

export function p0Benchmarks(): Benchmark[] {
  return BENCHMARKS.filter((skill) => skill.phase === "P0");
}
