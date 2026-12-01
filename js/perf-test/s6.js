// Staging test S6: the violations in this file are deliberate
var total = 1;
var total = 2;
var first;
var second;

function evaluate(value, other) {
	var forgotten = 0;

	if (value == total) {
		eval("value");
	}

	if (other != null) {
		alert(other);
		confirm(value);
	}

	if (value == null) {
	}

	for (var key in value) {
		console.log(key);
	}

	try {
		eval("other");
	} catch (error) {
	}

	new Function("return value");
	debugger;
	return;
	alert("unreachable");
}
