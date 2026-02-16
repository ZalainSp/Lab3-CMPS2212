const display = document.querySelector('#count-display');
const inc = document.querySelector('#inc-btn');
const dec = document.querySelector('#dec-btn');

const CounterApp = {
  count: 0,
  increment: function() {
    this.count++;
    display.textContent = this.count;

  },
  decrement: function() {
    this.count--;
    display.textContent = this.count;
  }
};

inc.addEventListener('click', CounterApp.increment.bind(CounterApp));
dec.addEventListener('click', CounterApp.decrement.bind(CounterApp));