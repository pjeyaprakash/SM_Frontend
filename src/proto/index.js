/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $TypeError = $util.global.TypeError, $Number = $util.global.Number, $String = $util.global.String, $parseInt = $util.global.parseInt, $BigInt = $util.global.BigInt, $Array = $util.global.Array;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const customer = $root.customer = (() => {

    /**
     * Namespace customer.
     * @exports customer
     * @namespace
     */
    const customer = {};

    customer.Customer = (function() {

        /**
         * Properties of a Customer.
         * @typedef {Object} customer.Customer.$Properties
         * @property {number|null} [id] Customer id
         * @property {string|null} [cusCode] Customer cusCode
         * @property {string|null} [cusName] Customer cusName
         * @property {string|null} [lineCode] Customer lineCode
         * @property {string|null} [address] Customer address
         * @property {number|Long|null} [totalValue] Customer totalValue
         * @property {number|Long|null} [actualValue] Customer actualValue
         * @property {number|Long|null} [paid] Customer paid
         * @property {number|Long|null} [debt] Customer debt
         * @property {number|Long|null} [revenue] Customer revenue
         * @property {number|Long|null} [profit] Customer profit
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Customer.
         * @memberof customer
         * @interface ICustomer
         * @augments customer.Customer.$Properties
         * @deprecated Use customer.Customer.$Properties instead.
         */

        /**
         * Shape of a Customer.
         * @typedef {customer.Customer.$Properties} customer.Customer.$Shape
         */

        /**
         * Constructs a new Customer.
         * @memberof customer
         * @classdesc Represents a Customer.
         * @constructor
         * @param {customer.Customer.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Customer = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Customer id.
         * @member {number} id
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.id = 0;

        /**
         * Customer cusCode.
         * @member {string} cusCode
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.cusCode = "";

        /**
         * Customer cusName.
         * @member {string} cusName
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.cusName = "";

        /**
         * Customer lineCode.
         * @member {string} lineCode
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.lineCode = "";

        /**
         * Customer address.
         * @member {string} address
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.address = "";

        /**
         * Customer totalValue.
         * @member {number|Long} totalValue
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.totalValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer actualValue.
         * @member {number|Long} actualValue
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.actualValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer paid.
         * @member {number|Long} paid
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.paid = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer debt.
         * @member {number|Long} debt
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.debt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer revenue.
         * @member {number|Long} revenue
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.revenue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer profit.
         * @member {number|Long} profit
         * @memberof customer.Customer
         * @instance
         */
        Customer.prototype.profit = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new Customer instance using the specified properties.
         * @function create
         * @memberof customer.Customer
         * @static
         * @param {customer.Customer.$Properties=} [properties] Properties to set
         * @returns {customer.Customer} Customer instance
         * @type {{
         *   (properties: customer.Customer.$Shape): customer.Customer & customer.Customer.$Shape;
         *   (properties?: customer.Customer.$Properties): customer.Customer;
         * }}
         */
        Customer.create = function(properties) {
            return new Customer(properties);
        };

        /**
         * Encodes the specified Customer message. Does not implicitly {@link customer.Customer.verify|verify} messages.
         * @function encode
         * @memberof customer.Customer
         * @static
         * @param {customer.Customer.$Properties} message Customer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Customer.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.cusCode);
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.cusName);
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.lineCode);
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.address);
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.totalValue);
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.actualValue);
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.paid);
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.debt);
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.revenue);
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.profit);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Customer message, length delimited. Does not implicitly {@link customer.Customer.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.Customer
         * @static
         * @param {customer.Customer.$Properties} message Customer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Customer.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a Customer message from the specified reader or buffer.
         * @function decode
         * @memberof customer.Customer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.Customer & customer.Customer.$Shape} Customer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Customer.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.Customer(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusCode = value;
                        else
                            delete message.cusCode;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusName = value;
                        else
                            delete message.cusName;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.lineCode = value;
                        else
                            delete message.lineCode;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.address = value;
                        else
                            delete message.address;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.totalValue = value;
                        else
                            delete message.totalValue;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.actualValue = value;
                        else
                            delete message.actualValue;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.paid = value;
                        else
                            delete message.paid;
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.debt = value;
                        else
                            delete message.debt;
                        continue;
                    }
                case 10: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.revenue = value;
                        else
                            delete message.revenue;
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.profit = value;
                        else
                            delete message.profit;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a Customer message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.Customer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.Customer & customer.Customer.$Shape} Customer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Customer.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Customer message.
         * @function verify
         * @memberof customer.Customer
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Customer.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id))
                    return "id: integer expected";
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                if (!$util.isString(message.cusCode))
                    return "cusCode: string expected";
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                if (!$util.isString(message.cusName))
                    return "cusName: string expected";
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                if (!$util.isString(message.lineCode))
                    return "lineCode: string expected";
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                if (!$util.isInteger(message.totalValue) && !(message.totalValue && $util.isInteger(message.totalValue.low) && $util.isInteger(message.totalValue.high)))
                    return "totalValue: integer|Long expected";
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                if (!$util.isInteger(message.actualValue) && !(message.actualValue && $util.isInteger(message.actualValue.low) && $util.isInteger(message.actualValue.high)))
                    return "actualValue: integer|Long expected";
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                if (!$util.isInteger(message.paid) && !(message.paid && $util.isInteger(message.paid.low) && $util.isInteger(message.paid.high)))
                    return "paid: integer|Long expected";
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (!$util.isInteger(message.debt) && !(message.debt && $util.isInteger(message.debt.low) && $util.isInteger(message.debt.high)))
                    return "debt: integer|Long expected";
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                if (!$util.isInteger(message.revenue) && !(message.revenue && $util.isInteger(message.revenue.low) && $util.isInteger(message.revenue.high)))
                    return "revenue: integer|Long expected";
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                if (!$util.isInteger(message.profit) && !(message.profit && $util.isInteger(message.profit.low) && $util.isInteger(message.profit.high)))
                    return "profit: integer|Long expected";
            return null;
        };

        /**
         * Creates a Customer message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.Customer
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.Customer} Customer
         */
        Customer.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.Customer)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.Customer: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.Customer();
            if (object.id != null)
                if ($Number(object.id) !== 0)
                    message.id = object.id | 0;
            if (object.cusCode != null)
                if (typeof object.cusCode !== "string" || object.cusCode.length)
                    message.cusCode = $String(object.cusCode);
            if (object.cusName != null)
                if (typeof object.cusName !== "string" || object.cusName.length)
                    message.cusName = $String(object.cusName);
            if (object.lineCode != null)
                if (typeof object.lineCode !== "string" || object.lineCode.length)
                    message.lineCode = $String(object.lineCode);
            if (object.address != null)
                if (typeof object.address !== "string" || object.address.length)
                    message.address = $String(object.address);
            if (object.totalValue != null)
                if (typeof object.totalValue === "object" ? object.totalValue.low || object.totalValue.high : $Number(object.totalValue) !== 0)
                    if ($util.Long)
                        message.totalValue = $util.Long.fromValue(object.totalValue, false);
                    else if (typeof object.totalValue === "string")
                        message.totalValue = $parseInt(object.totalValue, 10);
                    else if (typeof object.totalValue === "number")
                        message.totalValue = object.totalValue;
                    else if (typeof object.totalValue === "object")
                        message.totalValue = new $util.LongBits(object.totalValue.low >>> 0, object.totalValue.high >>> 0).toNumber();
            if (object.actualValue != null)
                if (typeof object.actualValue === "object" ? object.actualValue.low || object.actualValue.high : $Number(object.actualValue) !== 0)
                    if ($util.Long)
                        message.actualValue = $util.Long.fromValue(object.actualValue, false);
                    else if (typeof object.actualValue === "string")
                        message.actualValue = $parseInt(object.actualValue, 10);
                    else if (typeof object.actualValue === "number")
                        message.actualValue = object.actualValue;
                    else if (typeof object.actualValue === "object")
                        message.actualValue = new $util.LongBits(object.actualValue.low >>> 0, object.actualValue.high >>> 0).toNumber();
            if (object.paid != null)
                if (typeof object.paid === "object" ? object.paid.low || object.paid.high : $Number(object.paid) !== 0)
                    if ($util.Long)
                        message.paid = $util.Long.fromValue(object.paid, false);
                    else if (typeof object.paid === "string")
                        message.paid = $parseInt(object.paid, 10);
                    else if (typeof object.paid === "number")
                        message.paid = object.paid;
                    else if (typeof object.paid === "object")
                        message.paid = new $util.LongBits(object.paid.low >>> 0, object.paid.high >>> 0).toNumber();
            if (object.debt != null)
                if (typeof object.debt === "object" ? object.debt.low || object.debt.high : $Number(object.debt) !== 0)
                    if ($util.Long)
                        message.debt = $util.Long.fromValue(object.debt, false);
                    else if (typeof object.debt === "string")
                        message.debt = $parseInt(object.debt, 10);
                    else if (typeof object.debt === "number")
                        message.debt = object.debt;
                    else if (typeof object.debt === "object")
                        message.debt = new $util.LongBits(object.debt.low >>> 0, object.debt.high >>> 0).toNumber();
            if (object.revenue != null)
                if (typeof object.revenue === "object" ? object.revenue.low || object.revenue.high : $Number(object.revenue) !== 0)
                    if ($util.Long)
                        message.revenue = $util.Long.fromValue(object.revenue, false);
                    else if (typeof object.revenue === "string")
                        message.revenue = $parseInt(object.revenue, 10);
                    else if (typeof object.revenue === "number")
                        message.revenue = object.revenue;
                    else if (typeof object.revenue === "object")
                        message.revenue = new $util.LongBits(object.revenue.low >>> 0, object.revenue.high >>> 0).toNumber();
            if (object.profit != null)
                if (typeof object.profit === "object" ? object.profit.low || object.profit.high : $Number(object.profit) !== 0)
                    if ($util.Long)
                        message.profit = $util.Long.fromValue(object.profit, false);
                    else if (typeof object.profit === "string")
                        message.profit = $parseInt(object.profit, 10);
                    else if (typeof object.profit === "number")
                        message.profit = object.profit;
                    else if (typeof object.profit === "object")
                        message.profit = new $util.LongBits(object.profit.low >>> 0, object.profit.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a Customer message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.Customer
         * @static
         * @param {customer.Customer} message Customer
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Customer.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.id = 0;
                object.cusCode = "";
                object.cusName = "";
                object.lineCode = "";
                object.address = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.totalValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.totalValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.actualValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.actualValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.paid = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.paid = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.debt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.debt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.revenue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.revenue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.profit = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.profit = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                object.id = message.id;
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                object.cusCode = message.cusCode;
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                object.cusName = message.cusName;
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                object.lineCode = message.lineCode;
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                object.address = message.address;
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.totalValue = typeof message.totalValue === "number" ? $BigInt(message.totalValue) : $util.Long.fromBits(message.totalValue.low >>> 0, message.totalValue.high >>> 0, false).toBigInt();
                else if (typeof message.totalValue === "number")
                    object.totalValue = options.longs === $String ? $String(message.totalValue) : message.totalValue;
                else
                    object.totalValue = options.longs === $String ? $util.Long.prototype.toString.call(message.totalValue) : options.longs === $Number ? new $util.LongBits(message.totalValue.low >>> 0, message.totalValue.high >>> 0).toNumber() : message.totalValue;
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.actualValue = typeof message.actualValue === "number" ? $BigInt(message.actualValue) : $util.Long.fromBits(message.actualValue.low >>> 0, message.actualValue.high >>> 0, false).toBigInt();
                else if (typeof message.actualValue === "number")
                    object.actualValue = options.longs === $String ? $String(message.actualValue) : message.actualValue;
                else
                    object.actualValue = options.longs === $String ? $util.Long.prototype.toString.call(message.actualValue) : options.longs === $Number ? new $util.LongBits(message.actualValue.low >>> 0, message.actualValue.high >>> 0).toNumber() : message.actualValue;
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.paid = typeof message.paid === "number" ? $BigInt(message.paid) : $util.Long.fromBits(message.paid.low >>> 0, message.paid.high >>> 0, false).toBigInt();
                else if (typeof message.paid === "number")
                    object.paid = options.longs === $String ? $String(message.paid) : message.paid;
                else
                    object.paid = options.longs === $String ? $util.Long.prototype.toString.call(message.paid) : options.longs === $Number ? new $util.LongBits(message.paid.low >>> 0, message.paid.high >>> 0).toNumber() : message.paid;
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.debt = typeof message.debt === "number" ? $BigInt(message.debt) : $util.Long.fromBits(message.debt.low >>> 0, message.debt.high >>> 0, false).toBigInt();
                else if (typeof message.debt === "number")
                    object.debt = options.longs === $String ? $String(message.debt) : message.debt;
                else
                    object.debt = options.longs === $String ? $util.Long.prototype.toString.call(message.debt) : options.longs === $Number ? new $util.LongBits(message.debt.low >>> 0, message.debt.high >>> 0).toNumber() : message.debt;
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.revenue = typeof message.revenue === "number" ? $BigInt(message.revenue) : $util.Long.fromBits(message.revenue.low >>> 0, message.revenue.high >>> 0, false).toBigInt();
                else if (typeof message.revenue === "number")
                    object.revenue = options.longs === $String ? $String(message.revenue) : message.revenue;
                else
                    object.revenue = options.longs === $String ? $util.Long.prototype.toString.call(message.revenue) : options.longs === $Number ? new $util.LongBits(message.revenue.low >>> 0, message.revenue.high >>> 0).toNumber() : message.revenue;
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.profit = typeof message.profit === "number" ? $BigInt(message.profit) : $util.Long.fromBits(message.profit.low >>> 0, message.profit.high >>> 0, false).toBigInt();
                else if (typeof message.profit === "number")
                    object.profit = options.longs === $String ? $String(message.profit) : message.profit;
                else
                    object.profit = options.longs === $String ? $util.Long.prototype.toString.call(message.profit) : options.longs === $Number ? new $util.LongBits(message.profit.low >>> 0, message.profit.high >>> 0).toNumber() : message.profit;
            return object;
        };

        /**
         * Converts this Customer to JSON.
         * @function toJSON
         * @memberof customer.Customer
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Customer.prototype.toJSON = function() {
            return Customer.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Customer
         * @function getTypeUrl
         * @memberof customer.Customer
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Customer.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.Customer";
        };

        return Customer;
    })();

    customer.GetCustomer = (function() {

        /**
         * Properties of a GetCustomer.
         * @typedef {Object} customer.GetCustomer.$Properties
         * @property {number|null} [id] GetCustomer id
         * @property {string|null} [cusCode] GetCustomer cusCode
         * @property {string|null} [cusName] GetCustomer cusName
         * @property {string|null} [lineCode] GetCustomer lineCode
         * @property {string|null} [address] GetCustomer address
         * @property {number|Long|null} [totalValue] GetCustomer totalValue
         * @property {number|Long|null} [actualValue] GetCustomer actualValue
         * @property {number|Long|null} [paid] GetCustomer paid
         * @property {number|Long|null} [debt] GetCustomer debt
         * @property {number|Long|null} [revenue] GetCustomer revenue
         * @property {number|Long|null} [profit] GetCustomer profit
         * @property {number|Long|null} [total] GetCustomer total
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a GetCustomer.
         * @memberof customer
         * @interface IGetCustomer
         * @augments customer.GetCustomer.$Properties
         * @deprecated Use customer.GetCustomer.$Properties instead.
         */

        /**
         * Shape of a GetCustomer.
         * @typedef {customer.GetCustomer.$Properties} customer.GetCustomer.$Shape
         */

        /**
         * Constructs a new GetCustomer.
         * @memberof customer
         * @classdesc Represents a GetCustomer.
         * @constructor
         * @param {customer.GetCustomer.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const GetCustomer = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * GetCustomer id.
         * @member {number} id
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.id = 0;

        /**
         * GetCustomer cusCode.
         * @member {string} cusCode
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.cusCode = "";

        /**
         * GetCustomer cusName.
         * @member {string} cusName
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.cusName = "";

        /**
         * GetCustomer lineCode.
         * @member {string} lineCode
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.lineCode = "";

        /**
         * GetCustomer address.
         * @member {string} address
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.address = "";

        /**
         * GetCustomer totalValue.
         * @member {number|Long} totalValue
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.totalValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer actualValue.
         * @member {number|Long} actualValue
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.actualValue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer paid.
         * @member {number|Long} paid
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.paid = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer debt.
         * @member {number|Long} debt
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.debt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer revenue.
         * @member {number|Long} revenue
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.revenue = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer profit.
         * @member {number|Long} profit
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.profit = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetCustomer total.
         * @member {number|Long} total
         * @memberof customer.GetCustomer
         * @instance
         */
        GetCustomer.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GetCustomer instance using the specified properties.
         * @function create
         * @memberof customer.GetCustomer
         * @static
         * @param {customer.GetCustomer.$Properties=} [properties] Properties to set
         * @returns {customer.GetCustomer} GetCustomer instance
         * @type {{
         *   (properties: customer.GetCustomer.$Shape): customer.GetCustomer & customer.GetCustomer.$Shape;
         *   (properties?: customer.GetCustomer.$Properties): customer.GetCustomer;
         * }}
         */
        GetCustomer.create = function(properties) {
            return new GetCustomer(properties);
        };

        /**
         * Encodes the specified GetCustomer message. Does not implicitly {@link customer.GetCustomer.verify|verify} messages.
         * @function encode
         * @memberof customer.GetCustomer
         * @static
         * @param {customer.GetCustomer.$Properties} message GetCustomer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetCustomer.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.cusCode);
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.cusName);
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.lineCode);
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.address);
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.totalValue);
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.actualValue);
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.paid);
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.debt);
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.revenue);
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.profit);
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 12, wireType 0 =*/96).int64(message.total);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetCustomer message, length delimited. Does not implicitly {@link customer.GetCustomer.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.GetCustomer
         * @static
         * @param {customer.GetCustomer.$Properties} message GetCustomer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetCustomer.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a GetCustomer message from the specified reader or buffer.
         * @function decode
         * @memberof customer.GetCustomer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.GetCustomer & customer.GetCustomer.$Shape} GetCustomer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetCustomer.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.GetCustomer(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusCode = value;
                        else
                            delete message.cusCode;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusName = value;
                        else
                            delete message.cusName;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.lineCode = value;
                        else
                            delete message.lineCode;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.address = value;
                        else
                            delete message.address;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.totalValue = value;
                        else
                            delete message.totalValue;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.actualValue = value;
                        else
                            delete message.actualValue;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.paid = value;
                        else
                            delete message.paid;
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.debt = value;
                        else
                            delete message.debt;
                        continue;
                    }
                case 10: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.revenue = value;
                        else
                            delete message.revenue;
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.profit = value;
                        else
                            delete message.profit;
                        continue;
                    }
                case 12: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.total = value;
                        else
                            delete message.total;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetCustomer message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.GetCustomer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.GetCustomer & customer.GetCustomer.$Shape} GetCustomer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetCustomer.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetCustomer message.
         * @function verify
         * @memberof customer.GetCustomer
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetCustomer.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id))
                    return "id: integer expected";
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                if (!$util.isString(message.cusCode))
                    return "cusCode: string expected";
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                if (!$util.isString(message.cusName))
                    return "cusName: string expected";
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                if (!$util.isString(message.lineCode))
                    return "lineCode: string expected";
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                if (!$util.isInteger(message.totalValue) && !(message.totalValue && $util.isInteger(message.totalValue.low) && $util.isInteger(message.totalValue.high)))
                    return "totalValue: integer|Long expected";
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                if (!$util.isInteger(message.actualValue) && !(message.actualValue && $util.isInteger(message.actualValue.low) && $util.isInteger(message.actualValue.high)))
                    return "actualValue: integer|Long expected";
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                if (!$util.isInteger(message.paid) && !(message.paid && $util.isInteger(message.paid.low) && $util.isInteger(message.paid.high)))
                    return "paid: integer|Long expected";
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (!$util.isInteger(message.debt) && !(message.debt && $util.isInteger(message.debt.low) && $util.isInteger(message.debt.high)))
                    return "debt: integer|Long expected";
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                if (!$util.isInteger(message.revenue) && !(message.revenue && $util.isInteger(message.revenue.low) && $util.isInteger(message.revenue.high)))
                    return "revenue: integer|Long expected";
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                if (!$util.isInteger(message.profit) && !(message.profit && $util.isInteger(message.profit.low) && $util.isInteger(message.profit.high)))
                    return "profit: integer|Long expected";
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a GetCustomer message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.GetCustomer
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.GetCustomer} GetCustomer
         */
        GetCustomer.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.GetCustomer)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.GetCustomer: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.GetCustomer();
            if (object.id != null)
                if ($Number(object.id) !== 0)
                    message.id = object.id | 0;
            if (object.cusCode != null)
                if (typeof object.cusCode !== "string" || object.cusCode.length)
                    message.cusCode = $String(object.cusCode);
            if (object.cusName != null)
                if (typeof object.cusName !== "string" || object.cusName.length)
                    message.cusName = $String(object.cusName);
            if (object.lineCode != null)
                if (typeof object.lineCode !== "string" || object.lineCode.length)
                    message.lineCode = $String(object.lineCode);
            if (object.address != null)
                if (typeof object.address !== "string" || object.address.length)
                    message.address = $String(object.address);
            if (object.totalValue != null)
                if (typeof object.totalValue === "object" ? object.totalValue.low || object.totalValue.high : $Number(object.totalValue) !== 0)
                    if ($util.Long)
                        message.totalValue = $util.Long.fromValue(object.totalValue, false);
                    else if (typeof object.totalValue === "string")
                        message.totalValue = $parseInt(object.totalValue, 10);
                    else if (typeof object.totalValue === "number")
                        message.totalValue = object.totalValue;
                    else if (typeof object.totalValue === "object")
                        message.totalValue = new $util.LongBits(object.totalValue.low >>> 0, object.totalValue.high >>> 0).toNumber();
            if (object.actualValue != null)
                if (typeof object.actualValue === "object" ? object.actualValue.low || object.actualValue.high : $Number(object.actualValue) !== 0)
                    if ($util.Long)
                        message.actualValue = $util.Long.fromValue(object.actualValue, false);
                    else if (typeof object.actualValue === "string")
                        message.actualValue = $parseInt(object.actualValue, 10);
                    else if (typeof object.actualValue === "number")
                        message.actualValue = object.actualValue;
                    else if (typeof object.actualValue === "object")
                        message.actualValue = new $util.LongBits(object.actualValue.low >>> 0, object.actualValue.high >>> 0).toNumber();
            if (object.paid != null)
                if (typeof object.paid === "object" ? object.paid.low || object.paid.high : $Number(object.paid) !== 0)
                    if ($util.Long)
                        message.paid = $util.Long.fromValue(object.paid, false);
                    else if (typeof object.paid === "string")
                        message.paid = $parseInt(object.paid, 10);
                    else if (typeof object.paid === "number")
                        message.paid = object.paid;
                    else if (typeof object.paid === "object")
                        message.paid = new $util.LongBits(object.paid.low >>> 0, object.paid.high >>> 0).toNumber();
            if (object.debt != null)
                if (typeof object.debt === "object" ? object.debt.low || object.debt.high : $Number(object.debt) !== 0)
                    if ($util.Long)
                        message.debt = $util.Long.fromValue(object.debt, false);
                    else if (typeof object.debt === "string")
                        message.debt = $parseInt(object.debt, 10);
                    else if (typeof object.debt === "number")
                        message.debt = object.debt;
                    else if (typeof object.debt === "object")
                        message.debt = new $util.LongBits(object.debt.low >>> 0, object.debt.high >>> 0).toNumber();
            if (object.revenue != null)
                if (typeof object.revenue === "object" ? object.revenue.low || object.revenue.high : $Number(object.revenue) !== 0)
                    if ($util.Long)
                        message.revenue = $util.Long.fromValue(object.revenue, false);
                    else if (typeof object.revenue === "string")
                        message.revenue = $parseInt(object.revenue, 10);
                    else if (typeof object.revenue === "number")
                        message.revenue = object.revenue;
                    else if (typeof object.revenue === "object")
                        message.revenue = new $util.LongBits(object.revenue.low >>> 0, object.revenue.high >>> 0).toNumber();
            if (object.profit != null)
                if (typeof object.profit === "object" ? object.profit.low || object.profit.high : $Number(object.profit) !== 0)
                    if ($util.Long)
                        message.profit = $util.Long.fromValue(object.profit, false);
                    else if (typeof object.profit === "string")
                        message.profit = $parseInt(object.profit, 10);
                    else if (typeof object.profit === "number")
                        message.profit = object.profit;
                    else if (typeof object.profit === "object")
                        message.profit = new $util.LongBits(object.profit.low >>> 0, object.profit.high >>> 0).toNumber();
            if (object.total != null)
                if (typeof object.total === "object" ? object.total.low || object.total.high : $Number(object.total) !== 0)
                    if ($util.Long)
                        message.total = $util.Long.fromValue(object.total, false);
                    else if (typeof object.total === "string")
                        message.total = $parseInt(object.total, 10);
                    else if (typeof object.total === "number")
                        message.total = object.total;
                    else if (typeof object.total === "object")
                        message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GetCustomer message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.GetCustomer
         * @static
         * @param {customer.GetCustomer} message GetCustomer
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetCustomer.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.id = 0;
                object.cusCode = "";
                object.cusName = "";
                object.lineCode = "";
                object.address = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.totalValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.totalValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.actualValue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.actualValue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.paid = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.paid = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.debt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.debt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.revenue = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.revenue = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.profit = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.profit = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.total = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.total = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                object.id = message.id;
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                object.cusCode = message.cusCode;
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                object.cusName = message.cusName;
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                object.lineCode = message.lineCode;
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                object.address = message.address;
            if (message.totalValue != null && $Object.hasOwnProperty.call(message, "totalValue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.totalValue = typeof message.totalValue === "number" ? $BigInt(message.totalValue) : $util.Long.fromBits(message.totalValue.low >>> 0, message.totalValue.high >>> 0, false).toBigInt();
                else if (typeof message.totalValue === "number")
                    object.totalValue = options.longs === $String ? $String(message.totalValue) : message.totalValue;
                else
                    object.totalValue = options.longs === $String ? $util.Long.prototype.toString.call(message.totalValue) : options.longs === $Number ? new $util.LongBits(message.totalValue.low >>> 0, message.totalValue.high >>> 0).toNumber() : message.totalValue;
            if (message.actualValue != null && $Object.hasOwnProperty.call(message, "actualValue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.actualValue = typeof message.actualValue === "number" ? $BigInt(message.actualValue) : $util.Long.fromBits(message.actualValue.low >>> 0, message.actualValue.high >>> 0, false).toBigInt();
                else if (typeof message.actualValue === "number")
                    object.actualValue = options.longs === $String ? $String(message.actualValue) : message.actualValue;
                else
                    object.actualValue = options.longs === $String ? $util.Long.prototype.toString.call(message.actualValue) : options.longs === $Number ? new $util.LongBits(message.actualValue.low >>> 0, message.actualValue.high >>> 0).toNumber() : message.actualValue;
            if (message.paid != null && $Object.hasOwnProperty.call(message, "paid"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.paid = typeof message.paid === "number" ? $BigInt(message.paid) : $util.Long.fromBits(message.paid.low >>> 0, message.paid.high >>> 0, false).toBigInt();
                else if (typeof message.paid === "number")
                    object.paid = options.longs === $String ? $String(message.paid) : message.paid;
                else
                    object.paid = options.longs === $String ? $util.Long.prototype.toString.call(message.paid) : options.longs === $Number ? new $util.LongBits(message.paid.low >>> 0, message.paid.high >>> 0).toNumber() : message.paid;
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.debt = typeof message.debt === "number" ? $BigInt(message.debt) : $util.Long.fromBits(message.debt.low >>> 0, message.debt.high >>> 0, false).toBigInt();
                else if (typeof message.debt === "number")
                    object.debt = options.longs === $String ? $String(message.debt) : message.debt;
                else
                    object.debt = options.longs === $String ? $util.Long.prototype.toString.call(message.debt) : options.longs === $Number ? new $util.LongBits(message.debt.low >>> 0, message.debt.high >>> 0).toNumber() : message.debt;
            if (message.revenue != null && $Object.hasOwnProperty.call(message, "revenue"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.revenue = typeof message.revenue === "number" ? $BigInt(message.revenue) : $util.Long.fromBits(message.revenue.low >>> 0, message.revenue.high >>> 0, false).toBigInt();
                else if (typeof message.revenue === "number")
                    object.revenue = options.longs === $String ? $String(message.revenue) : message.revenue;
                else
                    object.revenue = options.longs === $String ? $util.Long.prototype.toString.call(message.revenue) : options.longs === $Number ? new $util.LongBits(message.revenue.low >>> 0, message.revenue.high >>> 0).toNumber() : message.revenue;
            if (message.profit != null && $Object.hasOwnProperty.call(message, "profit"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.profit = typeof message.profit === "number" ? $BigInt(message.profit) : $util.Long.fromBits(message.profit.low >>> 0, message.profit.high >>> 0, false).toBigInt();
                else if (typeof message.profit === "number")
                    object.profit = options.longs === $String ? $String(message.profit) : message.profit;
                else
                    object.profit = options.longs === $String ? $util.Long.prototype.toString.call(message.profit) : options.longs === $Number ? new $util.LongBits(message.profit.low >>> 0, message.profit.high >>> 0).toNumber() : message.profit;
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.total = typeof message.total === "number" ? $BigInt(message.total) : $util.Long.fromBits(message.total.low >>> 0, message.total.high >>> 0, false).toBigInt();
                else if (typeof message.total === "number")
                    object.total = options.longs === $String ? $String(message.total) : message.total;
                else
                    object.total = options.longs === $String ? $util.Long.prototype.toString.call(message.total) : options.longs === $Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            return object;
        };

        /**
         * Converts this GetCustomer to JSON.
         * @function toJSON
         * @memberof customer.GetCustomer
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetCustomer.prototype.toJSON = function() {
            return GetCustomer.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for GetCustomer
         * @function getTypeUrl
         * @memberof customer.GetCustomer
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        GetCustomer.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.GetCustomer";
        };

        return GetCustomer;
    })();

    customer.CustomerList = (function() {

        /**
         * Properties of a CustomerList.
         * @typedef {Object} customer.CustomerList.$Properties
         * @property {Array.<customer.GetCustomer.$Properties>|null} [customers] CustomerList customers
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a CustomerList.
         * @memberof customer
         * @interface ICustomerList
         * @augments customer.CustomerList.$Properties
         * @deprecated Use customer.CustomerList.$Properties instead.
         */

        /**
         * Shape of a CustomerList.
         * @typedef {customer.CustomerList.$Properties} customer.CustomerList.$Shape
         */

        /**
         * Constructs a new CustomerList.
         * @memberof customer
         * @classdesc Represents a CustomerList.
         * @constructor
         * @param {customer.CustomerList.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const CustomerList = function (properties) {
            this.customers = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * CustomerList customers.
         * @member {Array.<customer.GetCustomer.$Properties>} customers
         * @memberof customer.CustomerList
         * @instance
         */
        CustomerList.prototype.customers = $util.emptyArray;

        /**
         * Creates a new CustomerList instance using the specified properties.
         * @function create
         * @memberof customer.CustomerList
         * @static
         * @param {customer.CustomerList.$Properties=} [properties] Properties to set
         * @returns {customer.CustomerList} CustomerList instance
         * @type {{
         *   (properties: customer.CustomerList.$Shape): customer.CustomerList & customer.CustomerList.$Shape;
         *   (properties?: customer.CustomerList.$Properties): customer.CustomerList;
         * }}
         */
        CustomerList.create = function(properties) {
            return new CustomerList(properties);
        };

        /**
         * Encodes the specified CustomerList message. Does not implicitly {@link customer.CustomerList.verify|verify} messages.
         * @function encode
         * @memberof customer.CustomerList
         * @static
         * @param {customer.CustomerList.$Properties} message CustomerList message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CustomerList.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.customers != null && message.customers.length)
                for (let i = 0; i < message.customers.length; ++i)
                    $root.customer.GetCustomer.encode(message.customers[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified CustomerList message, length delimited. Does not implicitly {@link customer.CustomerList.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.CustomerList
         * @static
         * @param {customer.CustomerList.$Properties} message CustomerList message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CustomerList.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a CustomerList message from the specified reader or buffer.
         * @function decode
         * @memberof customer.CustomerList
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.CustomerList & customer.CustomerList.$Shape} CustomerList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CustomerList.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.CustomerList();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.customers && message.customers.length))
                            message.customers = [];
                        message.customers.push($root.customer.GetCustomer.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a CustomerList message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.CustomerList
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.CustomerList & customer.CustomerList.$Shape} CustomerList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CustomerList.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CustomerList message.
         * @function verify
         * @memberof customer.CustomerList
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CustomerList.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.customers != null && $Object.hasOwnProperty.call(message, "customers")) {
                if (!$Array.isArray(message.customers))
                    return "customers: array expected";
                for (let i = 0; i < message.customers.length; ++i) {
                    let error = $root.customer.GetCustomer.verify(message.customers[i], _depth + 1);
                    if (error)
                        return "customers." + error;
                }
            }
            return null;
        };

        /**
         * Creates a CustomerList message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.CustomerList
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.CustomerList} CustomerList
         */
        CustomerList.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.CustomerList)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.CustomerList: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.CustomerList();
            if (object.customers) {
                if (!$Array.isArray(object.customers))
                    throw $TypeError(".customer.CustomerList.customers: array expected");
                message.customers = $Array(object.customers.length);
                for (let i = 0; i < object.customers.length; ++i) {
                    if (!$util.isObject(object.customers[i]))
                        throw $TypeError(".customer.CustomerList.customers: object expected");
                    message.customers[i] = $root.customer.GetCustomer.fromObject(object.customers[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a CustomerList message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.CustomerList
         * @static
         * @param {customer.CustomerList} message CustomerList
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CustomerList.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.customers = [];
            if (message.customers && message.customers.length) {
                object.customers = $Array(message.customers.length);
                for (let j = 0; j < message.customers.length; ++j)
                    object.customers[j] = $root.customer.GetCustomer.toObject(message.customers[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this CustomerList to JSON.
         * @function toJSON
         * @memberof customer.CustomerList
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CustomerList.prototype.toJSON = function() {
            return CustomerList.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for CustomerList
         * @function getTypeUrl
         * @memberof customer.CustomerList
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        CustomerList.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.CustomerList";
        };

        return CustomerList;
    })();

    customer.PostCustomer = (function() {

        /**
         * Properties of a PostCustomer.
         * @typedef {Object} customer.PostCustomer.$Properties
         * @property {number|null} [id] PostCustomer id
         * @property {string|null} [cusCode] PostCustomer cusCode
         * @property {string|null} [cusName] PostCustomer cusName
         * @property {string|null} [lineCode] PostCustomer lineCode
         * @property {string|null} [address] PostCustomer address
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PostCustomer.
         * @memberof customer
         * @interface IPostCustomer
         * @augments customer.PostCustomer.$Properties
         * @deprecated Use customer.PostCustomer.$Properties instead.
         */

        /**
         * Shape of a PostCustomer.
         * @typedef {customer.PostCustomer.$Properties} customer.PostCustomer.$Shape
         */

        /**
         * Constructs a new PostCustomer.
         * @memberof customer
         * @classdesc Represents a PostCustomer.
         * @constructor
         * @param {customer.PostCustomer.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PostCustomer = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PostCustomer id.
         * @member {number} id
         * @memberof customer.PostCustomer
         * @instance
         */
        PostCustomer.prototype.id = 0;

        /**
         * PostCustomer cusCode.
         * @member {string} cusCode
         * @memberof customer.PostCustomer
         * @instance
         */
        PostCustomer.prototype.cusCode = "";

        /**
         * PostCustomer cusName.
         * @member {string} cusName
         * @memberof customer.PostCustomer
         * @instance
         */
        PostCustomer.prototype.cusName = "";

        /**
         * PostCustomer lineCode.
         * @member {string} lineCode
         * @memberof customer.PostCustomer
         * @instance
         */
        PostCustomer.prototype.lineCode = "";

        /**
         * PostCustomer address.
         * @member {string} address
         * @memberof customer.PostCustomer
         * @instance
         */
        PostCustomer.prototype.address = "";

        /**
         * Creates a new PostCustomer instance using the specified properties.
         * @function create
         * @memberof customer.PostCustomer
         * @static
         * @param {customer.PostCustomer.$Properties=} [properties] Properties to set
         * @returns {customer.PostCustomer} PostCustomer instance
         * @type {{
         *   (properties: customer.PostCustomer.$Shape): customer.PostCustomer & customer.PostCustomer.$Shape;
         *   (properties?: customer.PostCustomer.$Properties): customer.PostCustomer;
         * }}
         */
        PostCustomer.create = function(properties) {
            return new PostCustomer(properties);
        };

        /**
         * Encodes the specified PostCustomer message. Does not implicitly {@link customer.PostCustomer.verify|verify} messages.
         * @function encode
         * @memberof customer.PostCustomer
         * @static
         * @param {customer.PostCustomer.$Properties} message PostCustomer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostCustomer.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.cusCode);
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.cusName);
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.lineCode);
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.address);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PostCustomer message, length delimited. Does not implicitly {@link customer.PostCustomer.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.PostCustomer
         * @static
         * @param {customer.PostCustomer.$Properties} message PostCustomer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostCustomer.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a PostCustomer message from the specified reader or buffer.
         * @function decode
         * @memberof customer.PostCustomer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.PostCustomer & customer.PostCustomer.$Shape} PostCustomer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostCustomer.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.PostCustomer(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusCode = value;
                        else
                            delete message.cusCode;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusName = value;
                        else
                            delete message.cusName;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.lineCode = value;
                        else
                            delete message.lineCode;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.address = value;
                        else
                            delete message.address;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PostCustomer message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.PostCustomer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.PostCustomer & customer.PostCustomer.$Shape} PostCustomer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostCustomer.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PostCustomer message.
         * @function verify
         * @memberof customer.PostCustomer
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PostCustomer.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id))
                    return "id: integer expected";
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                if (!$util.isString(message.cusCode))
                    return "cusCode: string expected";
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                if (!$util.isString(message.cusName))
                    return "cusName: string expected";
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                if (!$util.isString(message.lineCode))
                    return "lineCode: string expected";
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            return null;
        };

        /**
         * Creates a PostCustomer message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.PostCustomer
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.PostCustomer} PostCustomer
         */
        PostCustomer.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.PostCustomer)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.PostCustomer: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.PostCustomer();
            if (object.id != null)
                if ($Number(object.id) !== 0)
                    message.id = object.id | 0;
            if (object.cusCode != null)
                if (typeof object.cusCode !== "string" || object.cusCode.length)
                    message.cusCode = $String(object.cusCode);
            if (object.cusName != null)
                if (typeof object.cusName !== "string" || object.cusName.length)
                    message.cusName = $String(object.cusName);
            if (object.lineCode != null)
                if (typeof object.lineCode !== "string" || object.lineCode.length)
                    message.lineCode = $String(object.lineCode);
            if (object.address != null)
                if (typeof object.address !== "string" || object.address.length)
                    message.address = $String(object.address);
            return message;
        };

        /**
         * Creates a plain object from a PostCustomer message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.PostCustomer
         * @static
         * @param {customer.PostCustomer} message PostCustomer
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PostCustomer.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.id = 0;
                object.cusCode = "";
                object.cusName = "";
                object.lineCode = "";
                object.address = "";
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                object.id = message.id;
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                object.cusCode = message.cusCode;
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                object.cusName = message.cusName;
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                object.lineCode = message.lineCode;
            if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                object.address = message.address;
            return object;
        };

        /**
         * Converts this PostCustomer to JSON.
         * @function toJSON
         * @memberof customer.PostCustomer
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PostCustomer.prototype.toJSON = function() {
            return PostCustomer.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PostCustomer
         * @function getTypeUrl
         * @memberof customer.PostCustomer
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PostCustomer.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.PostCustomer";
        };

        return PostCustomer;
    })();

    customer.SearchCustomerName = (function() {

        /**
         * Properties of a SearchCustomerName.
         * @typedef {Object} customer.SearchCustomerName.$Properties
         * @property {string|null} [cusCode] SearchCustomerName cusCode
         * @property {string|null} [cusName] SearchCustomerName cusName
         * @property {string|null} [lineCode] SearchCustomerName lineCode
         * @property {number|Long|null} [debt] SearchCustomerName debt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a SearchCustomerName.
         * @memberof customer
         * @interface ISearchCustomerName
         * @augments customer.SearchCustomerName.$Properties
         * @deprecated Use customer.SearchCustomerName.$Properties instead.
         */

        /**
         * Shape of a SearchCustomerName.
         * @typedef {customer.SearchCustomerName.$Properties} customer.SearchCustomerName.$Shape
         */

        /**
         * Constructs a new SearchCustomerName.
         * @memberof customer
         * @classdesc Represents a SearchCustomerName.
         * @constructor
         * @param {customer.SearchCustomerName.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const SearchCustomerName = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * SearchCustomerName cusCode.
         * @member {string} cusCode
         * @memberof customer.SearchCustomerName
         * @instance
         */
        SearchCustomerName.prototype.cusCode = "";

        /**
         * SearchCustomerName cusName.
         * @member {string} cusName
         * @memberof customer.SearchCustomerName
         * @instance
         */
        SearchCustomerName.prototype.cusName = "";

        /**
         * SearchCustomerName lineCode.
         * @member {string} lineCode
         * @memberof customer.SearchCustomerName
         * @instance
         */
        SearchCustomerName.prototype.lineCode = "";

        /**
         * SearchCustomerName debt.
         * @member {number|Long} debt
         * @memberof customer.SearchCustomerName
         * @instance
         */
        SearchCustomerName.prototype.debt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new SearchCustomerName instance using the specified properties.
         * @function create
         * @memberof customer.SearchCustomerName
         * @static
         * @param {customer.SearchCustomerName.$Properties=} [properties] Properties to set
         * @returns {customer.SearchCustomerName} SearchCustomerName instance
         * @type {{
         *   (properties: customer.SearchCustomerName.$Shape): customer.SearchCustomerName & customer.SearchCustomerName.$Shape;
         *   (properties?: customer.SearchCustomerName.$Properties): customer.SearchCustomerName;
         * }}
         */
        SearchCustomerName.create = function(properties) {
            return new SearchCustomerName(properties);
        };

        /**
         * Encodes the specified SearchCustomerName message. Does not implicitly {@link customer.SearchCustomerName.verify|verify} messages.
         * @function encode
         * @memberof customer.SearchCustomerName
         * @static
         * @param {customer.SearchCustomerName.$Properties} message SearchCustomerName message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchCustomerName.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.cusCode);
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.cusName);
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.lineCode);
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.debt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified SearchCustomerName message, length delimited. Does not implicitly {@link customer.SearchCustomerName.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.SearchCustomerName
         * @static
         * @param {customer.SearchCustomerName.$Properties} message SearchCustomerName message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchCustomerName.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SearchCustomerName message from the specified reader or buffer.
         * @function decode
         * @memberof customer.SearchCustomerName
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.SearchCustomerName & customer.SearchCustomerName.$Shape} SearchCustomerName
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchCustomerName.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.SearchCustomerName(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusCode = value;
                        else
                            delete message.cusCode;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.cusName = value;
                        else
                            delete message.cusName;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.lineCode = value;
                        else
                            delete message.lineCode;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.debt = value;
                        else
                            delete message.debt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a SearchCustomerName message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.SearchCustomerName
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.SearchCustomerName & customer.SearchCustomerName.$Shape} SearchCustomerName
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchCustomerName.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SearchCustomerName message.
         * @function verify
         * @memberof customer.SearchCustomerName
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SearchCustomerName.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                if (!$util.isString(message.cusCode))
                    return "cusCode: string expected";
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                if (!$util.isString(message.cusName))
                    return "cusName: string expected";
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                if (!$util.isString(message.lineCode))
                    return "lineCode: string expected";
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (!$util.isInteger(message.debt) && !(message.debt && $util.isInteger(message.debt.low) && $util.isInteger(message.debt.high)))
                    return "debt: integer|Long expected";
            return null;
        };

        /**
         * Creates a SearchCustomerName message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.SearchCustomerName
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.SearchCustomerName} SearchCustomerName
         */
        SearchCustomerName.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.SearchCustomerName)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.SearchCustomerName: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.SearchCustomerName();
            if (object.cusCode != null)
                if (typeof object.cusCode !== "string" || object.cusCode.length)
                    message.cusCode = $String(object.cusCode);
            if (object.cusName != null)
                if (typeof object.cusName !== "string" || object.cusName.length)
                    message.cusName = $String(object.cusName);
            if (object.lineCode != null)
                if (typeof object.lineCode !== "string" || object.lineCode.length)
                    message.lineCode = $String(object.lineCode);
            if (object.debt != null)
                if (typeof object.debt === "object" ? object.debt.low || object.debt.high : $Number(object.debt) !== 0)
                    if ($util.Long)
                        message.debt = $util.Long.fromValue(object.debt, false);
                    else if (typeof object.debt === "string")
                        message.debt = $parseInt(object.debt, 10);
                    else if (typeof object.debt === "number")
                        message.debt = object.debt;
                    else if (typeof object.debt === "object")
                        message.debt = new $util.LongBits(object.debt.low >>> 0, object.debt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a SearchCustomerName message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.SearchCustomerName
         * @static
         * @param {customer.SearchCustomerName} message SearchCustomerName
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SearchCustomerName.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.cusCode = "";
                object.cusName = "";
                object.lineCode = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.debt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.debt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.cusCode != null && $Object.hasOwnProperty.call(message, "cusCode"))
                object.cusCode = message.cusCode;
            if (message.cusName != null && $Object.hasOwnProperty.call(message, "cusName"))
                object.cusName = message.cusName;
            if (message.lineCode != null && $Object.hasOwnProperty.call(message, "lineCode"))
                object.lineCode = message.lineCode;
            if (message.debt != null && $Object.hasOwnProperty.call(message, "debt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.debt = typeof message.debt === "number" ? $BigInt(message.debt) : $util.Long.fromBits(message.debt.low >>> 0, message.debt.high >>> 0, false).toBigInt();
                else if (typeof message.debt === "number")
                    object.debt = options.longs === $String ? $String(message.debt) : message.debt;
                else
                    object.debt = options.longs === $String ? $util.Long.prototype.toString.call(message.debt) : options.longs === $Number ? new $util.LongBits(message.debt.low >>> 0, message.debt.high >>> 0).toNumber() : message.debt;
            return object;
        };

        /**
         * Converts this SearchCustomerName to JSON.
         * @function toJSON
         * @memberof customer.SearchCustomerName
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SearchCustomerName.prototype.toJSON = function() {
            return SearchCustomerName.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for SearchCustomerName
         * @function getTypeUrl
         * @memberof customer.SearchCustomerName
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        SearchCustomerName.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.SearchCustomerName";
        };

        return SearchCustomerName;
    })();

    customer.SearchCustomerNameResponse = (function() {

        /**
         * Properties of a SearchCustomerNameResponse.
         * @typedef {Object} customer.SearchCustomerNameResponse.$Properties
         * @property {Array.<customer.SearchCustomerName.$Properties>|null} [customerNames] SearchCustomerNameResponse customerNames
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a SearchCustomerNameResponse.
         * @memberof customer
         * @interface ISearchCustomerNameResponse
         * @augments customer.SearchCustomerNameResponse.$Properties
         * @deprecated Use customer.SearchCustomerNameResponse.$Properties instead.
         */

        /**
         * Shape of a SearchCustomerNameResponse.
         * @typedef {customer.SearchCustomerNameResponse.$Properties} customer.SearchCustomerNameResponse.$Shape
         */

        /**
         * Constructs a new SearchCustomerNameResponse.
         * @memberof customer
         * @classdesc Represents a SearchCustomerNameResponse.
         * @constructor
         * @param {customer.SearchCustomerNameResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const SearchCustomerNameResponse = function (properties) {
            this.customerNames = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * SearchCustomerNameResponse customerNames.
         * @member {Array.<customer.SearchCustomerName.$Properties>} customerNames
         * @memberof customer.SearchCustomerNameResponse
         * @instance
         */
        SearchCustomerNameResponse.prototype.customerNames = $util.emptyArray;

        /**
         * Creates a new SearchCustomerNameResponse instance using the specified properties.
         * @function create
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {customer.SearchCustomerNameResponse.$Properties=} [properties] Properties to set
         * @returns {customer.SearchCustomerNameResponse} SearchCustomerNameResponse instance
         * @type {{
         *   (properties: customer.SearchCustomerNameResponse.$Shape): customer.SearchCustomerNameResponse & customer.SearchCustomerNameResponse.$Shape;
         *   (properties?: customer.SearchCustomerNameResponse.$Properties): customer.SearchCustomerNameResponse;
         * }}
         */
        SearchCustomerNameResponse.create = function(properties) {
            return new SearchCustomerNameResponse(properties);
        };

        /**
         * Encodes the specified SearchCustomerNameResponse message. Does not implicitly {@link customer.SearchCustomerNameResponse.verify|verify} messages.
         * @function encode
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {customer.SearchCustomerNameResponse.$Properties} message SearchCustomerNameResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchCustomerNameResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.customerNames != null && message.customerNames.length)
                for (let i = 0; i < message.customerNames.length; ++i)
                    $root.customer.SearchCustomerName.encode(message.customerNames[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified SearchCustomerNameResponse message, length delimited. Does not implicitly {@link customer.SearchCustomerNameResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {customer.SearchCustomerNameResponse.$Properties} message SearchCustomerNameResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchCustomerNameResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a SearchCustomerNameResponse message from the specified reader or buffer.
         * @function decode
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {customer.SearchCustomerNameResponse & customer.SearchCustomerNameResponse.$Shape} SearchCustomerNameResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchCustomerNameResponse.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end = length === $undefined ? reader.len : reader.pos + length, message = _target || new $root.customer.SearchCustomerNameResponse();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.customerNames && message.customerNames.length))
                            message.customerNames = [];
                        message.customerNames.push($root.customer.SearchCustomerName.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a SearchCustomerNameResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {customer.SearchCustomerNameResponse & customer.SearchCustomerNameResponse.$Shape} SearchCustomerNameResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchCustomerNameResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SearchCustomerNameResponse message.
         * @function verify
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SearchCustomerNameResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.customerNames != null && $Object.hasOwnProperty.call(message, "customerNames")) {
                if (!$Array.isArray(message.customerNames))
                    return "customerNames: array expected";
                for (let i = 0; i < message.customerNames.length; ++i) {
                    let error = $root.customer.SearchCustomerName.verify(message.customerNames[i], _depth + 1);
                    if (error)
                        return "customerNames." + error;
                }
            }
            return null;
        };

        /**
         * Creates a SearchCustomerNameResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {customer.SearchCustomerNameResponse} SearchCustomerNameResponse
         */
        SearchCustomerNameResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.customer.SearchCustomerNameResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".customer.SearchCustomerNameResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.customer.SearchCustomerNameResponse();
            if (object.customerNames) {
                if (!$Array.isArray(object.customerNames))
                    throw $TypeError(".customer.SearchCustomerNameResponse.customerNames: array expected");
                message.customerNames = $Array(object.customerNames.length);
                for (let i = 0; i < object.customerNames.length; ++i) {
                    if (!$util.isObject(object.customerNames[i]))
                        throw $TypeError(".customer.SearchCustomerNameResponse.customerNames: object expected");
                    message.customerNames[i] = $root.customer.SearchCustomerName.fromObject(object.customerNames[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a SearchCustomerNameResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {customer.SearchCustomerNameResponse} message SearchCustomerNameResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SearchCustomerNameResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.customerNames = [];
            if (message.customerNames && message.customerNames.length) {
                object.customerNames = $Array(message.customerNames.length);
                for (let j = 0; j < message.customerNames.length; ++j)
                    object.customerNames[j] = $root.customer.SearchCustomerName.toObject(message.customerNames[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this SearchCustomerNameResponse to JSON.
         * @function toJSON
         * @memberof customer.SearchCustomerNameResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SearchCustomerNameResponse.prototype.toJSON = function() {
            return SearchCustomerNameResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for SearchCustomerNameResponse
         * @function getTypeUrl
         * @memberof customer.SearchCustomerNameResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        SearchCustomerNameResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/customer.SearchCustomerNameResponse";
        };

        return SearchCustomerNameResponse;
    })();

    return customer;
})();

export {
  $root as default
};
