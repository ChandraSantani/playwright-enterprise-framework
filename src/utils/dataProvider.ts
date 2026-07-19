import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { Logger } from './logger';

export class DataProvider {
  /**
   * Reads a JSON test data file from the testdata directory
   * @param fileName JSON file name (e.g. 'testData.json')
   */
  public static readJson<T>(fileName: string): T {
    const filePath = path.resolve(__dirname, '../testdata', fileName);
    try {
      const rawData = fs.readFileSync(filePath, 'utf-8');
      Logger.info(`Successfully loaded JSON test data from: ${fileName}`, 'DataProvider');
      return JSON.parse(rawData) as T;
    } catch (error) {
      Logger.error(`Failed to read JSON test data from: ${filePath}`, error, 'DataProvider');
      throw error;
    }
  }

  /**
   * Reads a CSV test data file from the testdata directory and converts it to typed objects
   * @param fileName CSV file name (e.g. 'users.csv')
   */
  public static readCsv<T>(fileName: string): T[] {
    const filePath = path.resolve(__dirname, '../testdata', fileName);
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
      });
      Logger.info(`Successfully loaded ${records.length} records from CSV: ${fileName}`, 'DataProvider');
      return records as T[];
    } catch (error) {
      Logger.error(`Failed to read CSV test data from: ${filePath}`, error, 'DataProvider');
      throw error;
    }
  }

  /**
   * Generate dynamic random string for test isolation
   */
  public static generateRandomString(prefix = 'test'): string {
    const randomHash = Math.random().toString(36).substring(2, 9);
    return `${prefix}_${Date.now()}_${randomHash}`;
  }

  /**
   * Generate random email address
   */
  public static generateRandomEmail(domain = 'example.com'): string {
    return `${this.generateRandomString('user')}@${domain}`;
  }
}
