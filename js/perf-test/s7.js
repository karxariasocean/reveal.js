// Staging test S7: the violations in this file are deliberate
var left = 1;
var left = 2;
var right;

function measure(value, other) {
	if (value == left) {
		eval("value");
	}

	if (value != null) {
		alert(value);
	}

	if (other) {
	}

	debugger;
	return;
	console.log("unreachable");
}
