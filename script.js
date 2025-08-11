document.addEventListener('DOMContentLoaded', () => {
  const citySelect = document.getElementById('city-select');
  const tableSelect = document.getElementById('table-select');
  const sections = document.querySelectorAll('.section');

  // Fetch and populate city dropdown
  fetch('http://localhost:3062/locations')
    .then(response => response.json())
    .then(data => {
      data.forEach(location => {
        const option = document.createElement('option');
        option.value = location.LocationID;
        option.textContent = location.Name;
        citySelect.appendChild(option);
      });
    })
    .catch(error => {
      console.error('Error fetching cities:', error);
    });

  // Event listener for city selection
  citySelect.addEventListener('change', () => {
    const locationId = citySelect.value;
    const selectedTable = tableSelect.value;

    sections.forEach(section => section.style.display = 'none');
    if (locationId) {
      showLocationDetails(locationId, selectedTable);
    }
  });

  // Event listener for table filtering
  tableSelect.addEventListener('change', () => {
    const locationId = citySelect.value;
    const selectedTable = tableSelect.value;

    sections.forEach(section => section.style.display = 'none');
    if (locationId) {
      showLocationDetails(locationId, selectedTable);
    }
  });

  function fetchData(sectionId, locationId) {
    let tableName;
    switch (sectionId) {
      case 'climate-data':
        tableName = 'climatedata';
        break;
      case 'weather-stations':
        tableName = 'weatherstations';
        break;
      case 'emission-data':
        tableName = 'emissiondata';
        break;
      case 'sea-level-data':
        tableName = 'sealeveldata';
        break;
      case 'climate-event':
        tableName = 'climateevent';
        break;
      case 'population-data':
        tableName = 'populationdata';
        break;
      case 'temperature-anomalies':
        tableName = 'temperatureanomalies';
        break;
      default:
        console.error('Unknown section:', sectionId);
        return;
    }

    let url = `http://localhost:3062/${tableName}?id=${locationId}`;

    console.log(`Fetching data from ${url}`);
    fetch(url)
      .then(response => response.json())
      .then(data => {
        console.log(`Data for ${sectionId}:`, data);
        displayTableData(sectionId, data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }

  function displayTableData(sectionId, data) {
    const sectionDiv = document.getElementById(sectionId);
    sectionDiv.innerHTML = ''; // Clear previous content

    if (data.length === 0) {
      sectionDiv.innerHTML = '<p>No data available.</p>';
      return;
    }

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    const headers = Object.keys(data[0]);
    const headerRow = document.createElement('tr');
    headers.forEach(header => {
      const th = document.createElement('th');
      th.textContent = header;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    data.forEach(row => {
      const tr = document.createElement('tr');
      headers.forEach(header => {
        const td = document.createElement('td');
        td.textContent = row[header];
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    sectionDiv.appendChild(table);
  }

  function showLocationDetails(locationId, selectedTable) {
    if (selectedTable) {
      fetchData(selectedTable, locationId);
      document.getElementById(selectedTable).style.display = 'block';
    } else {
      const detailSections = ['climate-data', 'weather-stations', 'emission-data', 'sea-level-data', 'climate-event', 'population-data', 'temperature-anomalies'];

      detailSections.forEach(sectionId => {
        fetchData(sectionId, locationId);
        document.getElementById(sectionId).style.display = 'block';
      });
    }
  }

  // Display the first section by default
  document.querySelector('.nav-link[data-section="locations"]').click();
});
