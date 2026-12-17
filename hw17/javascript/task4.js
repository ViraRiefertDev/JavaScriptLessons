"use strict";
// Створити клас Нагадувач. Кожні вказані кількості секунд (використати setInterval) програма нагадує
// про якусь подію (це просто текст) і також виводиться порядковий номер скільки раз вже нагадування було.
// Зробити так, щоб неможна було зробити одночасно декілька об’єктів-нагадувачів.
// Методи зупинки таймера, метод зміни повідомлення без зупинки таймера.
if (confirm('Почати тестування?')) {
    class Reminder {
        constructor(intervalInMS = 1000, message) {
            this.intervalInMS = 0;
            this.message = '';
            this.countOfReminders = 0;
            this.timerId = 0;
            if (Reminder.reminderRef) {
                return Reminder.reminderRef;
            }
            this.intervalInMS = intervalInMS;
            this.message = message;
            this.timerId = this.run();
            Reminder.reminderRef = this;
        }
        run() {
            return setInterval(() => {
                this.countOfReminders++;
                document.write(`${this.message} x ${this.countOfReminders}<br>`);
            }, this.intervalInMS);
        }
        setNewMessage(newMessage) {
            this.message = newMessage;
        }
        stopTimer() {
            clearInterval(this.timerId);
        }
    }
    const reminder = new Reminder(3000, 'Hello world!');
    setTimeout(() => {
        reminder.setNewMessage('Hello Ukraine!');
    }, 10000);
    setTimeout(() => {
        reminder.stopTimer();
        const reminder2 = new Reminder(2000, 'Hello everybody!');
        if (reminder === reminder2)
            document.write('Singleton працює!!');
    }, 20000);
}
