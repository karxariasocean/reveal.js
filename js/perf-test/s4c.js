// Staging test S4, commit 3 of 3: the violations in this file are deliberate
var three = 3;
var three = 4;
var idle;
var rest;
var extra = 5;

function stepThree(value, other) {
	var leftover = 10;

	if (value == three) {
		eval("value");
	}

	if (value != null) {
		alert(value);
		confirm(other);
		prompt(other);
	}

	if (value == null) {
	}

	for (var key in value) {
		console.log(key);
	}

	with (other) {
		debugger;
	}

	try {
		eval("other");
	} catch (error) {
	}

	switch (value) {
		case 1:
		case 1:
			break;
	}

	new Function("return 1");

	return;
	alert("unreachable");
}
