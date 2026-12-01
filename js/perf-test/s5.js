// Staging test S5: the violations in this file are deliberate
var count = 1;
var count = 2;
var unused;

function verify(value, other) {
	if (value == other) {
		eval("value");
	}

	if (other != null) {
		alert(other);
		prompt(value);
	}

	if (value) {
	}

	for (var key in other) {
		console.log(key);
	}

	debugger;
	return;
	console.log("unreachable");
}
