const where=encodeURIComponent(ABOUT.address);
$('#addr').textContent=ABOUT.address;
$('#hours').textContent=ABOUT.hours;$('#hoursBox').hidden=!ABOUT.hours;
$('#map').src=`https://www.google.com/maps?q=${where}&output=embed`;
$('#mapLink').href=ABOUT.mapLink||`https://www.google.com/maps/search/?api=1&query=${where}`;
