// Staging test S4, commit 2 of 3: the violations in this file are deliberate
var two = 2;
var two = 3;
var spare;

function stepTwo(value, other) {
	if (value == two) {
		eval("value");
	}

	if (other != null) {
		alert(other);
	}

	if (value) {
	}

	debugger;
}
