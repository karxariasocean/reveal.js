// Staging test S4, commit 1 of 3: the violations in this file are deliberate
var one = 1;

function stepOne(value) {
	if (value == one) {
		debugger;
	}
}
