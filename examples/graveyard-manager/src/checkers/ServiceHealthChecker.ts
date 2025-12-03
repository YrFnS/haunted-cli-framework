/**
 * ServiceHealthChecker - Monitors service health
 */

import { promises as fs } from 'fs';
import { HauntedFramework } from 'haunted-cli-framework';

export interface ServiceConfig {
  name: string;
  url: string;
  timeout?: number;
}

export interface HealthResult {
  name: string;
  url: string;
  alive: boolean;
  responseTime?: number;
  error?: string;
}

export class ServiceHealthChecker {
  constructor(private framework: HauntedFramework) {}

  async checkAll(configPath: string): Promise<HealthResult[]> {
    const services = await this.loadConfig(configPath);
    const results: HealthResult[] = [];

    for (const service of services) {
      const result = await this.checkService(service);
      results.push(result);
    }

    return results;
  }

  private async loadConfig(configPath: string): Promise<ServiceConfig[]> {
    try {
      const content = await fs.readFile(configPath, 'utf-8');
      const config = JSON.parse(content);
      return config.services || [];
    } catch (error) {
      this.framework.logger.warn('No config found, using defaults');
      return this.getDefaultServices();
    }
  }

  private getDefaultServices(): ServiceConfig[] {
    return [
      { name: 'Google', url: 'https://www.google.com', timeout: 5000 },
      { name: 'GitHub', url: 'https://github.com', timeout: 5000 },
      { name: 'Localhost (likely down)', url: 'http://localhost:3000', timeout: 2000 }
    ];
  }

  private async checkService(service: ServiceConfig): Promise<HealthResult> {
    const startTime = Date.now();
    
    try {
      // Simple HTTP check (in real implementation, use fetch or axios)
      const isAlive = await this.pingUrl(service.url, service.timeout || 5000);
      const responseTime = Date.now() - startTime;

      return {
        name: service.name,
        url: service.url,
        alive: isAlive,
        responseTime
      };
    } catch (error) {
      return {
        name: service.name,
        url: service.url,
        alive: false,
        error: `${error}`
      };
    }
  }

  private async pingUrl(url: string, timeout: number): Promise<boolean> {
    return new Promise((resolve) => {
      const startTime = Date.now();
      
      // Parse URL to get protocol
      let protocol: any;
      let hostname: string;
      let port: number;
      
      try {
        const urlObj = new URL(url);
        hostname = urlObj.hostname;
        port = urlObj.port ? parseInt(urlObj.port) : (urlObj.protocol === 'https:' ? 443 : 80);
        protocol = urlObj.protocol === 'https:' ? require('https') : require('http');
      } catch (error) {
        resolve(false);
        return;
      }

      const timeoutId = setTimeout(() => {
        resolve(false);
      }, timeout);

      const req = protocol.get(url, { timeout }, (res: any) => {
        clearTimeout(timeoutId);
        // Consider 2xx and 3xx as alive
        resolve(res.statusCode >= 200 && res.statusCode < 400);
      });

      req.on('error', () => {
        clearTimeout(timeoutId);
        resolve(false);
      });

      req.on('timeout', () => {
        req.destroy();
        clearTimeout(timeoutId);
        resolve(false);
      });
    });
  }
}
