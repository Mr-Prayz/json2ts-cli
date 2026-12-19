#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');

// Function to determine TypeScript type from JS value
function getType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'any[]';
  if (typeof value === 'object') return 'Record<string, any>';
  return typeof value; // string, number, boolean
}

// Function to generate the interface
function generateInterface(jsonData, interfaceName = 'Root') {
  let output = `interface ${interfaceName} {\n`;
  
  for (const [key, value] of Object.entries(jsonData)) {
    const type = getType(value);
    output += `  ${key}: ${type};\n`;
  }
  
  output += `}\n`;
  return output;
}

program
  .name('json2ts')
  .description('Convert JSON files to TypeScript interfaces')
  .version('1.0.0')
  .argument('<file>', 'Path to the JSON file')
  .option('-n, --name <name>', 'Name of the TypeScript interface', 'Root')
  .action((file, options) => {
    const filePath = path.resolve(file);

    if (!fs.existsSync(filePath)) {
      console.error(chalk.red(`❌ Error: File not found at ${filePath}`));
      process.exit(1);
    }

    try {
      const rawData = fs.readFileSync(filePath, 'utf-8');
      const jsonData = JSON.parse(rawData);
      
      const tsInterface = generateInterface(jsonData, options.name);
      
      console.log(chalk.green('✅ Successfully generated TypeScript Interface:\n'));
      console.log(chalk.cyan(tsInterface));
      
    } catch (error) {
      console.error(chalk.red(`❌ Error parsing JSON: ${error.message}`));
      process.exit(1);
    }
  });

program.parse();
