// Staging test S2: the violations in this file are deliberate
var first = 1;
var second = 2;
var second = 3;

function compare(value, other) {
	var result;

	if (value == other) {
		eval("value");
	} else if (value != null) {
		alert(value);
	}

	if (value) {
	}

	debugger;
	return result;
	console.log("unreachable");
}
