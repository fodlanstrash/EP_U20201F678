import Phaser from 'phaser';
import Preload from './states/Preload.js';
import Menu from './states/Menu.js';
import Game from './states/Game.js';

console.log('Preload:', Preload);
console.log('Menu:', Menu);
console.log('Game:', Game);

let config = {
  type: Phaser.AUTO,
  width: 640,
  height: 960,
  parent: 'game-container',
  scene: [Preload, Menu, Game],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false
    }
  }
};

new Phaser.Game(config);