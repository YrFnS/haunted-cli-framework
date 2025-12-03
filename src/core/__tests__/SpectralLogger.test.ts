/**
 * Unit tests for SpectralLogger
 */

import { SpectralLogger } from '../SpectralLogger';
import { LogLevel } from '../../types';

describe('SpectralLogger', () => {
  let logger: SpectralLogger;
  let consoleLogSpy: jest.SpyInstance;
  let consoleWarnSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    logger = new SpectralLogger();
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Ghost Mode', () => {
    it('should suppress info logs in ghost mode', () => {
      logger.setGhostMode(true);
      logger.info('test message');
      expect(consoleLogSpy).not.toHaveBeenCalled();
    });

    it('should suppress warn logs in ghost mode', () => {
      logger.setGhostMode(true);
      logger.warn('test warning');
      expect(consoleWarnSpy).not.toHaveBeenCalled();
    });

    it('should still show errors in ghost mode', () => {
      logger.setGhostMode(true);
      logger.error('test error');
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    it('should show logs when ghost mode is disabled', () => {
      logger.setGhostMode(false);
      logger.info('test message');
      expect(consoleLogSpy).toHaveBeenCalled();
    });
  });

  describe('Verbosity Levels', () => {
    it('should respect SILENT verbosity', () => {
      logger.setVerbosity(LogLevel.SILENT);
      logger.info('test');
      logger.warn('test');
      logger.error('test');
      expect(consoleLogSpy).not.toHaveBeenCalled();
      expect(consoleWarnSpy).not.toHaveBeenCalled();
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });

    it('should show only errors at ERROR level', () => {
      logger.setVerbosity(LogLevel.ERROR);
      logger.info('test');
      logger.warn('test');
      logger.error('test');
      expect(consoleLogSpy).not.toHaveBeenCalled();
      expect(consoleWarnSpy).not.toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    it('should show errors and warnings at WARN level', () => {
      logger.setVerbosity(LogLevel.WARN);
      logger.info('test');
      logger.warn('test');
      logger.error('test');
      expect(consoleLogSpy).not.toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    it('should show all logs at INFO level', () => {
      logger.setVerbosity(LogLevel.INFO);
      logger.info('test');
      logger.success('test');
      expect(consoleLogSpy).toHaveBeenCalledTimes(2);
    });

    it('should show debug logs at DEBUG level', () => {
      logger.setVerbosity(LogLevel.DEBUG);
      logger.debug('test debug');
      expect(consoleLogSpy).toHaveBeenCalled();
    });
  });

  describe('Log Methods', () => {
    it('should log info messages with spirit symbol', () => {
      logger.info('test message');
      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('test message')
      );
    });

    it('should log warnings with ghost symbol', () => {
      logger.warn('test warning');
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        expect.stringContaining('test warning')
      );
    });

    it('should log errors with skull symbol', () => {
      logger.error('test error');
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining('test error')
      );
    });

    it('should log success messages', () => {
      logger.success('test success');
      expect(consoleLogSpy).toHaveBeenCalledWith(
        expect.stringContaining('test success')
      );
    });
  });

  describe('Spinner', () => {
    it('should create a spinner', () => {
      const spinner = logger.spinner('Loading...');
      expect(spinner).toBeDefined();
      expect(spinner.stop).toBeDefined();
    });

    it('should create silent spinner in ghost mode', () => {
      logger.setGhostMode(true);
      const spinner = logger.spinner('Loading...');
      expect(spinner).toBeDefined();
    });
  });

  describe('Banner', () => {
    it('should display banner when not in ghost mode', () => {
      logger.banner('Test Banner');
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    it('should not display banner in ghost mode', () => {
      logger.setGhostMode(true);
      logger.banner('Test Banner');
      expect(consoleLogSpy).not.toHaveBeenCalled();
    });
  });
});
