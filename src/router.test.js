import { describe, it, expect, beforeEach, vi } from 'vitest';
import Backbone from 'backbone';
import AppRouter from './router';
import AppModel from './models/AppModel';
import menusData from './menus.json';

describe('AppRouter', () => {
  let model;
  let router;

  beforeEach(() => {
    // Mock Backbone.history with all required methods
    Backbone.history = {
      start: vi.fn(),
      navigate: vi.fn(),
      route: vi.fn()
    };

    model = new AppModel({ menus: menusData.menus });
    router = new AppRouter({ model });
  });

  describe('Initialization', () => {
    it('should initialize with model', () => {
      expect(router.model).toBe(model);
      expect(router.isNavigatingFromRoute).toBe(false);
    });

    it('should listen to model changes', () => {
      // Clear navigate calls from initialization
      Backbone.history.navigate.mockClear();
      // Change menu to trigger 'change' event which should call updateUrl -> navigate
      const currentMenu = model.get('menu');
      const newMenu = currentMenu === 'customers' ? 'orders' : 'customers';
      model.set('menu', newMenu);
      // updateUrl should be called, which calls navigate
      expect(Backbone.history.navigate).toHaveBeenCalled();
    });
  });

  describe('onRoute', () => {
    it('should update model with menu and tab from route', () => {
      router.onRoute('customers', 'general', null);
      expect(model.get('menu')).toBe('customers');
      expect(model.get('tab')).toBe('general');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should parse collapse query parameter', () => {
      router.onRoute('products', 'product-a', '?collapse=dimentions,weight');
      expect(model.get('collapse')).toEqual(['dimentions', 'weight']);
    });

    it('should handle empty collapse parameter', () => {
      router.onRoute('products', 'product-a', '?collapse=');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should handle single collapse id', () => {
      router.onRoute('products', 'product-a', '?collapse=dimentions');
      expect(model.get('collapse')).toEqual(['dimentions']);
    });

    it('should set isNavigatingFromRoute flag during route handling', () => {
      router.onRoute('customers', 'general', null);
      // Should be reset after handling
      expect(router.isNavigatingFromRoute).toBe(false);
    });
  });

  describe('updateUrl', () => {
    it('should navigate to correct URL fragment', () => {
      model.set({ menu: 'customers', tab: 'general' });
      router.updateUrl();
      expect(Backbone.history.navigate).toHaveBeenCalledWith(
        'customers/general',
        { trigger: false, replace: false }
      );
    });

    it('should include collapse parameter in URL when present', () => {
      model.set({ menu: 'products', tab: 'product-a', collapse: ['dimentions', 'weight'] });
      router.updateUrl();
      expect(Backbone.history.navigate).toHaveBeenCalledWith(
        'products/product-a?collapse=dimentions,weight',
        { trigger: false, replace: false }
      );
    });

    it('should not navigate when isNavigatingFromRoute is true', () => {
      router.isNavigatingFromRoute = true;
      model.set({ menu: 'customers', tab: 'general' });
      router.updateUrl();
      expect(Backbone.history.navigate).not.toHaveBeenCalled();
    });

    it('should handle empty menu and tab', () => {
      model.set({ menu: '', tab: '' });
      router.updateUrl();
      expect(Backbone.history.navigate).toHaveBeenCalledWith(
        '/',
        { trigger: false, replace: false }
      );
    });

    it('should not include collapse parameter when empty', () => {
      model.set({ menu: 'products', tab: 'product-a', collapse: [] });
      router.updateUrl();
      expect(Backbone.history.navigate).toHaveBeenCalledWith(
        'products/product-a',
        { trigger: false, replace: false }
      );
    });
  });
});
