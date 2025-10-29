import { describe, it, expect, beforeEach } from 'vitest';
import AppModel from './AppModel';
import menusData from '../menus.json';

describe('AppModel', () => {
  let model;

  beforeEach(() => {
    model = new AppModel({ menus: menusData.menus });
  });

  describe('Initialization', () => {
    it('should initialize with default values', () => {
      expect(model.get('menu')).toBe('products');
      expect(model.get('tab')).toBe('product-a');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should store menus in instance', () => {
      expect(model.menus).toEqual(menusData.menus);
    });

    it('should select first menu and first tab by default', () => {
      const firstMenu = menusData.menus[0];
      const firstTab = firstMenu.tabs[0];
      expect(model.get('menu')).toBe(firstMenu.id);
      expect(model.get('tab')).toBe(firstTab.id);
    });
  });

  describe('selectMenu', () => {
    it('should select a menu and reset to first tab', () => {
      model.selectMenu('customers');
      expect(model.get('menu')).toBe('customers');
      expect(model.get('tab')).toBe('general');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should reset collapse when selecting menu', () => {
      model.set('collapse', ['dimentions', 'weight']);
      model.selectMenu('customers');
      expect(model.get('collapse')).toEqual([]);
    });
  });

  describe('selectTab', () => {
    it('should select a tab within current menu', () => {
      model.selectTab('product-b');
      expect(model.get('tab')).toBe('product-b');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should reset collapse when selecting tab', () => {
      model.set('collapse', ['dimentions']);
      model.selectTab('product-b');
      expect(model.get('collapse')).toEqual([]);
    });

    it('should not change menu when selecting tab', () => {
      model.selectTab('product-b');
      expect(model.get('menu')).toBe('products');
    });
  });

  describe('toggleCollapse', () => {
    it('should add collapse id to array when not present', () => {
      model.toggleCollapse('dimentions');
      expect(model.get('collapse')).toContain('dimentions');
    });

    it('should remove collapse id from array when present', () => {
      model.set('collapse', ['dimentions', 'weight']);
      model.toggleCollapse('dimentions');
      expect(model.get('collapse')).not.toContain('dimentions');
      expect(model.get('collapse')).toContain('weight');
    });

    it('should handle multiple toggles correctly', () => {
      model.toggleCollapse('dimentions');
      model.toggleCollapse('weight');
      model.toggleCollapse('dimentions');
      expect(model.get('collapse')).toEqual(['weight']);
    });

    it('should maintain unique collapse ids', () => {
      model.set('collapse', ['dimentions']);
      model.toggleCollapse('dimentions');
      model.toggleCollapse('dimentions');
      expect(model.get('collapse')).toEqual(['dimentions']);
    });
  });
});
