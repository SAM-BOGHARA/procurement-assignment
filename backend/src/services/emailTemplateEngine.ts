import * as fs from 'fs';
import * as path from 'path';

/**
 * Email Template Engine
 * Supports simple variable interpolation using {{variable}} syntax
 */
export class EmailTemplateEngine {
  private templateCache: Map<string, string> = new Map();
  private templatesDir: string;

  constructor(templatesDir?: string) {
    this.templatesDir = templatesDir || path.join(__dirname, '../templates/emails');
  }

  /**
   * Load and cache a template
   */
  private loadTemplate(templateName: string): string {
    // Check cache first
    if (this.templateCache.has(templateName)) {
      return this.templateCache.get(templateName)!;
    }

    // Load from file
    const templatePath = path.join(this.templatesDir, `${templateName}.html`);
    
    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template not found: ${templateName}`);
    }

    const template = fs.readFileSync(templatePath, 'utf-8');
    
    // Cache for future use
    this.templateCache.set(templateName, template);
    
    return template;
  }

  /**
   * Render a template with data
   */
  render(templateName: string, data: Record<string, any>): string {
    const template = this.loadTemplate(templateName);
    
    // Simple variable interpolation
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return data[key] !== undefined ? String(data[key]) : match;
    });
  }

  /**
   * Clear template cache (useful for development)
   */
  clearCache(): void {
    this.templateCache.clear();
  }
}

// Singleton instance
export const emailTemplates = new EmailTemplateEngine();
