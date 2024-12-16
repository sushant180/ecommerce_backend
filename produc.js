// const fs = require('fs');
// const csv = require('csv-parser');
// const createCsvWriter = require('csv-writer').createObjectCsvWriter;

// // Function to generate random IDs
// function generateRandomId() {
//   return Math.random().toString(36).substr(2, 9); // Example: 'f2x0p1q7j'
// }

// // Input and output file paths
// const inputFile = './products.csv'; // Replace with your input file path
// const outputFile = './products_with_ids.csv'; // Replace with desired output file path

// // Read and process the CSV
// const rows = [];
// fs.createReadStream(inputFile)
//   .pipe(csv())
//   .on('data', (row) => {
//     row['Random ID'] = generateRandomId(); // Add a new column with random ID
//     rows.push(row);
//   })
//   .on('end', () => {
//     console.log('CSV file successfully processed.');
//     writeOutputFile(rows);
//   })
//   .on('error', (err) => {
//     console.error('Error reading CSV file:', err);
//   });

// // Write the updated rows to a new CSV file
// function writeOutputFile(data) {
//   const csvWriter = createCsvWriter({
//     path: outputFile,
//     header: [
//       ...Object.keys(data[0]).map((key) => ({ id: key, title: key })),
//     ],
//   });

//   csvWriter
//     .writeRecords(data)
//     .then(() => console.log('Updated CSV file written to', outputFile))
//     .catch((err) => console.error('Error writing CSV file:', err));
// }
const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

// Function to generate random IDs
function generateRandomId() {
  return Math.random().toString(36).substr(2, 9);
}

// Function to assign marketing channel based on weights
function assignMarketingChannel() {
  const random = Math.random() * 100; // Random number between 0 and 100
  let cumulativeWeight = 0;

  for (const channel of marketingChannels) {
    cumulativeWeight += channel.weight;
    if (random < cumulativeWeight) {
      return channel.name;
    }
  }

  return marketingChannels[marketingChannels.length - 1].name; 
}

// Define marketing channels and their weightage
const marketingChannels = [
    { name: 'Direct', weight: 52.65 },
    { name: 'Social', weight: 22.68 } ,
  { name: 'Referrals', weight: 8.87 },  
  { name: 'Display ads', weight: 8.10 },   
  { name: 'Organic Search', weight: 5.13 },
  { name: 'Paid Search', weight: 2.39 }, 
  { name: 'Email', weight: 0.19 },
];

// Input and output file paths
const inputFile = './products.csv'; 
const outputFile = './products_with_channels.csv'; 

// Read and process the CSV
const rows = [];
fs.createReadStream(inputFile)
  .pipe(csv())
  .on('data', (row) => {
    // row['Random ID'] = generateRandomId(); // Add a new column with random ID
    row['Marketing Channel'] = assignMarketingChannel(); // Add a new column for marketing channel
    rows.push(row);
  })
  .on('end', () => {
    console.log('CSV file successfully processed.');
    writeOutputFile(rows);
  })
  .on('error', (err) => {
    console.error('Error reading CSV file:', err);
  });

// Write the updated rows to a new CSV file
function writeOutputFile(data) {
  const csvWriter = createCsvWriter({
    path: outputFile,
    header: [
      ...Object.keys(data[0]).map((key) => ({ id: key, title: key })),
    ],
  });

  csvWriter
    .writeRecords(data)
    .then(() => console.log('Updated CSV file written to', outputFile))
    .catch((err) => console.error('Error writing CSV file:', err));
}

