function Report(ticket, building, room, type, description, priority, status){
	this.ticket = ticket;
	this.building = building;
	this.room = room;
	this.type = type;
	this.description = description;
	this.priority = priority;
	this.status = status;
}

var reports = [
	new Report("YU-1001", "Tuwaiq Building", "T-204", "Furniture", "Three chairs have broken legs", "Medium", "Fixed"),
	new Report("YU-1002", "Tuwaiq Building", "T-105", "Water Leak", "Water is dripping from the ceiling", "High", "New"),
	new Report("YU-1003", "Tuwaiq Building", "T-301", "Water Leak", "Leaking tap in the restroom", "High", "In Progress"),
	new Report("YU-1004", "Najd Building", "N-112", "Air Conditioning", "The AC is not cooling", "High", "In Progress"),
	new Report("YU-1005", "Najd Building", "N-201", "Projector", "The projector does not respond to the pen", "Medium", "New"),
	new Report("YU-1006", "Najd Building", "N-108", "Printer", "The printer jams on every page", "Low", "Fixed"),
	new Report("YU-1007", "Main Building", "M-118", "Classroom Space", "The classroom is too small for 45 students", "Low", "New"),
	new Report("YU-1008", "Main Building", "Main Hall", "Lighting", "Two ceiling lights are flickering", "Medium", "Fixed"),
	new Report("YU-1009", "Main Building", "M-210", "Classroom Space", "There are not enough seats", "Low", "In Progress"),
	new Report("YU-1010", "Library Hall", "Printing Corner", "Printer", "The printer prints blank pages", "Low", "New"),
	new Report("YU-1011", "Library Hall", "Reading Room 2", "Lighting", "The lights are too dim", "Medium", "Fixed"),
	new Report("YU-1012", "Library Hall", "Ground Floor", "Printer", "The printer is out of toner", "Low", "In Progress"),
	new Report("YU-1013", "Sports Center", "Gym", "Lighting", "Half of the gym lights do not turn on", "Medium", "New"),
	new Report("YU-1014", "Sports Center", "Changing Room", "Furniture", "A bench and a locker door are broken", "Medium", "Fixed"),
	new Report("YU-1015", "Sports Center", "Gym", "Air Conditioning", "The AC is very noisy", "High", "New")
];
var reportCount = 15;
var ticketNumber = 1016;

function getStatus(status){
	var label = "";
	switch(status){
		case "New":
			label = "<span class='new'>New</span>";
			break;
		case "In Progress":
			label = "<span class='progress'>In Progress</span>";
			break;
		case "Fixed":
			label = "<span class='fixed'>Fixed</span>";
			break;
	}
	return label;
}

function makeRow(report){
	var row = "<tr>";
	row = row + "<td>" + report.ticket + "</td>";
	row = row + "<td>" + report.building + "</td>";
	row = row + "<td>" + report.room + "</td>";
	row = row + "<td>" + report.type + "</td>";
	row = row + "<td>" + report.description + "</td>";
	row = row + "<td>" + report.priority + "</td>";
	row = row + "<td>" + getStatus(report.status) + "</td>";
	row = row + "</tr>";
	return row;
}

function showReports(){
	var building = document.getElementById("building").value;
	var result = "";
	for(var i = 0; i < reportCount; i++){
		if(building == "All"){
			result = result + makeRow(reports[i]);
		} else if(building == reports[i].building){
			result = result + makeRow(reports[i]);
		}
	}
	document.getElementById("reportRows").innerHTML = result;
}

function submitReport(){
	var name = document.getElementById("name").value;
	var building = document.getElementById("building").value;
	var room = document.getElementById("room").value;
	var type = document.getElementById("type").value;
	var description = document.getElementById("description").value;

	if(name == ""){
		alert("Please enter your name.");
	} else if(building == "Choose a building"){
		alert("Please choose a building.");
	} else if(room == ""){
		alert("Please enter the room number.");
	} else if(type == "Choose a problem type"){
		alert("Please choose the problem type.");
	} else if(description == ""){
		alert("Please describe the problem.");
	} else {
		document.getElementById("receipt").innerHTML = "<h3> Thank you, " + name + "! Your report was received. Your ticket number is YU-" + ticketNumber + ". </h3>";
		ticketNumber++;
	}
}

function Building(name, commonIssue, lastResolved){
	this.name = name;
	this.commonIssue = commonIssue;
	this.lastResolved = lastResolved;
}

var buildings = [
	new Building("Tuwaiq Building", "Water Leak", "Three chairs have broken legs"),
	new Building("Najd Building", "Air Conditioning", "The printer jams on every page"),
	new Building("Main Building", "Classroom Space", "Two ceiling lights are flickering"),
	new Building("Library Hall", "Printer", "The lights are too dim"),
	new Building("Sports Center", "Lighting", "A bench and a locker door are broken")
];

function showBuilding(number){
	for(var i = 0; i < 5; i++){
		document.getElementById("b" + i).style.color = "#FAF6F0";
	}
	document.getElementById("b" + number).style.color = "#C48A5A";

	var building = buildings[number];
	var active = 0;
	var fixed = 0;
	var high = 0;
	var rows = "";

	for(var i = 0; i < reportCount; i++){
		if(reports[i].building == building.name){
			rows = rows + makeRow(reports[i]);
			if(reports[i].status == "Fixed"){
				fixed++;
			} else {
				active++;
				if(reports[i].priority == "High"){
					high++;
				}
			}
		}
	}

	document.getElementById("buildingName").innerHTML = building.name;
	document.getElementById("active").innerHTML = active;
	document.getElementById("fixed").innerHTML = fixed;
	document.getElementById("high").innerHTML = high;
	document.getElementById("common").innerHTML = building.commonIssue;
	document.getElementById("last").innerHTML = building.lastResolved;
	document.getElementById("buildingRows").innerHTML = rows;

	if(high > 0){
		document.getElementById("warning").innerHTML = "Warning: this building has " + high + " high priority problem(s).";
		document.getElementById("warning").style.color = "#C48A5A";
		alert("Warning: " + building.name + " has " + high + " high priority problem(s).");
	} else {
		document.getElementById("warning").innerHTML = "No high priority problems in this building.";
		document.getElementById("warning").style.color = "#FAF6F0";
	}
}
