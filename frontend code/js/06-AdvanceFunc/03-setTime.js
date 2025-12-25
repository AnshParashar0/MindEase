let alarm = () => {
  console.log("Alarm Ringing");
};
// setTimeout(alarm, 5000); // after 5 sec alarm will ring
// // cancel the timer
// // first  we need to store the timer id
// let timerId = setTimeout(alarm, 5000);
// clearTimeout(timerId); // timer cancelled

// setInterval
let intervalId = setInterval(alarm, 2000); // alarm will ring after every 2 sec
setTimeout(() => clearInterval(intervalId), 10000); // after 10 sec interval will be cleared