import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,

    subscribe() {
        this._handler = () => {
            obj.count += 1;
        };
        EventEmitter.on('click', this._handler);
    },

    unsubscribe() {
        EventEmitter.off('click', this._handler);
    },
};

export const obj1 = {
    first(...args) {
        return this.second(...args.reverse());
    },

    second() {},
};
