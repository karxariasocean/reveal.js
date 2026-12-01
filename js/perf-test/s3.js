// Staging test S3: the violations in this file are deliberate
var alpha = 1;
var alpha = 2;
var beta;
var gamma = 3;

function inspect(value, other) {
	var unusedLocal = 10;

	if (value == other) {
		eval("value");
	}

	if (value != null) {
		alert(value);
		confirm(other);
	}

	if (value == null) {
	}

	for (var index in value) {
		console.log(index);
	}

	with (other) {
		debugger;
	}

	try {
		eval("other");
	} catch (error) {
	}

	return;
	alert("unreachable");
}
