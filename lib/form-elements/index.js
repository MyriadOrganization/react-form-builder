"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));

var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));

var _typeof2 = _interopRequireDefault(require("@babel/runtime/helpers/typeof"));

var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));

var _assertThisInitialized2 = _interopRequireDefault(require("@babel/runtime/helpers/assertThisInitialized"));

var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));

var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));

var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));

var _inherits2 = _interopRequireDefault(require("@babel/runtime/helpers/inherits"));

var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime/helpers/possibleConstructorReturn"));

var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime/helpers/getPrototypeOf"));

var _fileSaver = require("file-saver");

var _isomorphicFetch = _interopRequireDefault(require("isomorphic-fetch"));

var _react = _interopRequireDefault(require("react"));

var _reactBootstrapSlider = _interopRequireDefault(require("react-bootstrap-slider"));

var _reactSelect = _interopRequireDefault(require("react-select"));

var _reactSignatureCanvas = _interopRequireDefault(require("react-signature-canvas"));

var _reactTextareaAutosize = _interopRequireDefault(require("react-textarea-autosize"));

var _componentHeader = _interopRequireDefault(require("./component-header"));

var _componentLabel = _interopRequireDefault(require("./component-label"));

var _Icon = _interopRequireDefault(require("../Icons/Icon"));

var _datePicker = _interopRequireDefault(require("./date-picker"));

var _myxss = _interopRequireDefault(require("./myxss"));

var _starRating = _interopRequireDefault(require("./star-rating"));

var _fileHandlers = require("../file-handlers");

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2["default"])(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = (0, _getPrototypeOf2["default"])(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = (0, _getPrototypeOf2["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return (0, _possibleConstructorReturn2["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

var FormElements = {};

var Header = /*#__PURE__*/function (_React$Component) {
  (0, _inherits2["default"])(Header, _React$Component);

  var _super = _createSuper(Header);

  function Header() {
    (0, _classCallCheck2["default"])(this, Header);
    return _super.apply(this, arguments);
  }

  (0, _createClass2["default"])(Header, [{
    key: "render",
    value: function render() {
      // const headerClasses = `dynamic-input ${this.props.data.element}-input`;
      var classNames = "static";

      if (this.props.data.bold) {
        classNames += " bold";
      }

      if (this.props.data.italic) {
        classNames += " italic";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("h3", {
        className: "".concat(classNames, " header"),
        dangerouslySetInnerHTML: {
          __html: _myxss["default"].process(this.props.data.content)
        }
      }));
    }
  }]);
  return Header;
}(_react["default"].Component);

var Paragraph = /*#__PURE__*/function (_React$Component2) {
  (0, _inherits2["default"])(Paragraph, _React$Component2);

  var _super2 = _createSuper(Paragraph);

  function Paragraph() {
    (0, _classCallCheck2["default"])(this, Paragraph);
    return _super2.apply(this, arguments);
  }

  (0, _createClass2["default"])(Paragraph, [{
    key: "render",
    value: function render() {
      var classNames = "static";

      if (this.props.data.bold) {
        classNames += " bold";
      }

      if (this.props.data.italic) {
        classNames += " italic";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("p", {
        className: classNames,
        dangerouslySetInnerHTML: {
          __html: _myxss["default"].process(this.props.data.content)
        }
      }));
    }
  }]);
  return Paragraph;
}(_react["default"].Component);

var Label = /*#__PURE__*/function (_React$Component3) {
  (0, _inherits2["default"])(Label, _React$Component3);

  var _super3 = _createSuper(Label);

  function Label() {
    (0, _classCallCheck2["default"])(this, Label);
    return _super3.apply(this, arguments);
  }

  (0, _createClass2["default"])(Label, [{
    key: "render",
    value: function render() {
      var classNames = "static";

      if (this.props.data.bold) {
        classNames += " bold";
      }

      if (this.props.data.italic) {
        classNames += " italic";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("label", {
        className: classNames,
        dangerouslySetInnerHTML: {
          __html: _myxss["default"].process(this.props.data.content)
        }
      }));
    }
  }]);
  return Label;
}(_react["default"].Component);

var LineBreak = /*#__PURE__*/function (_React$Component4) {
  (0, _inherits2["default"])(LineBreak, _React$Component4);

  var _super4 = _createSuper(LineBreak);

  function LineBreak() {
    (0, _classCallCheck2["default"])(this, LineBreak);
    return _super4.apply(this, arguments);
  }

  (0, _createClass2["default"])(LineBreak, [{
    key: "render",
    value: function render() {
      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("hr", null));
    }
  }]);
  return LineBreak;
}(_react["default"].Component);

var TextInput = /*#__PURE__*/function (_React$Component5) {
  (0, _inherits2["default"])(TextInput, _React$Component5);

  var _super5 = _createSuper(TextInput);

  function TextInput(props) {
    var _this;

    (0, _classCallCheck2["default"])(this, TextInput);
    _this = _super5.call(this, props);
    _this.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this;
  }

  (0, _createClass2["default"])(TextInput, [{
    key: "render",
    value: function render() {
      var props = {};
      props.type = "text";
      props.className = "form-control shared-input";
      props.name = this.props.data.field_name;

      if (this.props.mutable) {
        props.defaultValue = this.props.defaultValue;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement("input", props)));
    }
  }]);
  return TextInput;
}(_react["default"].Component);

var EmailInput = /*#__PURE__*/function (_React$Component6) {
  (0, _inherits2["default"])(EmailInput, _React$Component6);

  var _super6 = _createSuper(EmailInput);

  function EmailInput(props) {
    var _this2;

    (0, _classCallCheck2["default"])(this, EmailInput);
    _this2 = _super6.call(this, props);
    _this2.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this2;
  }

  (0, _createClass2["default"])(EmailInput, [{
    key: "render",
    value: function render() {
      var props = {};
      props.type = "text";
      props.className = "form-control shared-input";
      props.name = this.props.data.field_name;

      if (this.props.mutable) {
        props.defaultValue = this.props.defaultValue;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement("input", props)));
    }
  }]);
  return EmailInput;
}(_react["default"].Component);

var NumberInput = /*#__PURE__*/function (_React$Component7) {
  (0, _inherits2["default"])(NumberInput, _React$Component7);

  var _super7 = _createSuper(NumberInput);

  function NumberInput(props) {
    var _this3;

    (0, _classCallCheck2["default"])(this, NumberInput);
    _this3 = _super7.call(this, props);
    _this3.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this3;
  }

  (0, _createClass2["default"])(NumberInput, [{
    key: "render",
    value: function render() {
      var props = {};
      props.type = "number";
      props.className = "form-control shared-input";
      props.name = this.props.data.field_name;

      if (this.props.mutable) {
        props.defaultValue = this.props.defaultValue;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement("input", props)));
    }
  }]);
  return NumberInput;
}(_react["default"].Component);

var TextArea = /*#__PURE__*/function (_React$Component8) {
  (0, _inherits2["default"])(TextArea, _React$Component8);

  var _super8 = _createSuper(TextArea);

  function TextArea(props) {
    var _this4;

    (0, _classCallCheck2["default"])(this, TextArea);
    _this4 = _super8.call(this, props);
    _this4.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this4;
  }

  (0, _createClass2["default"])(TextArea, [{
    key: "render",
    value: function render() {
      var props = {};
      props.className = "form-control shared-input";
      props.name = this.props.data.field_name;

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      if (this.props.mutable) {
        props.defaultValue = this.props.defaultValue;
        props.inputRef = this.inputField;
        props.onChange = this.props.handleChange;
      }

      if (!this.props.read_only) {
        props.maxRows = 20;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement(_reactTextareaAutosize["default"], props)));
    }
  }]);
  return TextArea;
}(_react["default"].Component);

var Dropdown = /*#__PURE__*/function (_React$Component9) {
  (0, _inherits2["default"])(Dropdown, _React$Component9);

  var _super9 = _createSuper(Dropdown);

  function Dropdown(props) {
    var _this5;

    (0, _classCallCheck2["default"])(this, Dropdown);
    _this5 = _super9.call(this, props);
    _this5.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this5;
  }

  (0, _createClass2["default"])(Dropdown, [{
    key: "render",
    value: function render() {
      var props = {};
      props.className = "form-control shared-input dropdown";
      props.name = this.props.data.field_name;

      if (this.props.mutable) {
        props.defaultValue = this.props.defaultValue;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement("select", props, /*#__PURE__*/_react["default"].createElement("option", {
        value: ""
      }, "Select\u2026"), this.props.data.options.filter(function (option) {
        return option.value !== "" || option.text;
      }).map(function (option) {
        var this_key = "preview_".concat(option.key);
        return /*#__PURE__*/_react["default"].createElement("option", {
          value: option.value,
          key: this_key
        }, option.text);
      }))));
    }
  }]);
  return Dropdown;
}(_react["default"].Component);

var Signature = /*#__PURE__*/function (_React$Component10) {
  (0, _inherits2["default"])(Signature, _React$Component10);

  var _super10 = _createSuper(Signature);

  function Signature(props) {
    var _this6;

    (0, _classCallCheck2["default"])(this, Signature);
    _this6 = _super10.call(this, props);
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this6), "clear", function () {
      if (_this6.state.defaultValue) {
        _this6.setState({
          defaultValue: ""
        });
      } else if (_this6.canvas.current) {
        _this6.canvas.current.clear();
      }
    });
    _this6.state = {
      defaultValue: props.defaultValue
    };
    _this6.inputField = /*#__PURE__*/_react["default"].createRef();
    _this6.canvas = /*#__PURE__*/_react["default"].createRef();
    return _this6;
  }

  (0, _createClass2["default"])(Signature, [{
    key: "render",
    value: function render() {
      var defaultValue = this.state.defaultValue;
      var canClear = !!defaultValue;
      var props = {};
      props.type = "hidden";
      props.name = this.props.data.field_name;

      if (this.props.mutable) {
        props.defaultValue = defaultValue;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      var pad_props = {
        clearOnResize: false
      }; // umd requires canvasProps={{ width: 400, height: 150 }}

      if (this.props.mutable) {
        pad_props.defaultValue = defaultValue;
        pad_props.ref = this.canvas;
        canClear = !this.props.read_only;
        props.onChange = this.props.handleChange;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      var sourceDataURL;

      if (defaultValue && defaultValue.length > 0) {
        sourceDataURL = "data:image/png;base64,".concat(defaultValue);
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), this.props.read_only === true || !!sourceDataURL ? /*#__PURE__*/_react["default"].createElement("img", {
        src: sourceDataURL
      }) : /*#__PURE__*/_react["default"].createElement(_reactSignatureCanvas["default"], pad_props), canClear && /*#__PURE__*/_react["default"].createElement("span", {
        className: "clear-signature",
        onClick: this.clear,
        title: "Clear Signature"
      }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
        icon: "close"
      })), /*#__PURE__*/_react["default"].createElement("input", props)));
    }
  }]);
  return Signature;
}(_react["default"].Component);

var Tags = /*#__PURE__*/function (_React$Component11) {
  (0, _inherits2["default"])(Tags, _React$Component11);

  var _super11 = _createSuper(Tags);

  function Tags(props) {
    var _this7;

    (0, _classCallCheck2["default"])(this, Tags);
    _this7 = _super11.call(this, props);
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this7), "handleChange", function (e) {
      _this7.setState({
        value: e || []
      });
    });
    _this7.inputField = /*#__PURE__*/_react["default"].createRef();
    var defaultValue = props.defaultValue,
        data = props.data;
    _this7.state = {
      value: _this7.getDefaultValue(defaultValue, data.options)
    };
    return _this7;
  }

  (0, _createClass2["default"])(Tags, [{
    key: "getDefaultValue",
    value: function getDefaultValue(defaultValue, options) {
      if (defaultValue) {
        if (typeof defaultValue === "string") {
          var vals = defaultValue.split(",").map(function (x) {
            return x.trim();
          });
          return options.filter(function (x) {
            return vals.indexOf(x.value) > -1;
          });
        }

        return options.filter(function (x) {
          return defaultValue.indexOf(x.value) > -1;
        });
      }

      return [];
    } // state = { value: this.props.defaultValue !== undefined ? this.props.defaultValue.split(',') : [] };

  }, {
    key: "render",
    value: function render() {
      var options = this.props.data.options.map(function (option) {
        option.label = option.text;
        return option;
      });
      var props = {};
      props.isMulti = true;
      props.classNamePrefix = "rfb-select";
      props.name = this.props.data.field_name;
      props.onChange = this.handleChange;
      props.options = options;

      if (!this.props.mutable) {
        props.value = options[0].text;
      } // to show a sample of what tags looks like


      if (this.props.mutable) {
        props.isDisabled = this.props.read_only;
        props.value = this.state.value;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement(_reactSelect["default"], props)));
    }
  }]);
  return Tags;
}(_react["default"].Component);

var Checkboxes = /*#__PURE__*/function (_React$Component12) {
  (0, _inherits2["default"])(Checkboxes, _React$Component12);

  var _super12 = _createSuper(Checkboxes);

  function Checkboxes(props) {
    var _this8;

    (0, _classCallCheck2["default"])(this, Checkboxes);
    _this8 = _super12.call(this, props);
    _this8.options = {};
    return _this8;
  }

  (0, _createClass2["default"])(Checkboxes, [{
    key: "render",
    value: function render() {
      var _this9 = this;

      var self = this;
      var classNames = "custom-control custom-checkbox";

      if (this.props.data.inline) {
        classNames += " option-inline";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], (0, _extends2["default"])({
        className: "form-label"
      }, this.props)), this.props.data.options.map(function (option) {
        var instancePrefix = _this9.props.instanceId ? "".concat(_this9.props.instanceId.replace(/:/g, ""), "_") : "";
        var this_key = "".concat(instancePrefix, "preview_").concat(option.key);
        var props = {};
        props.name = "option_".concat(option.key);
        props.type = "checkbox";
        props.value = option.value;

        if (self.props.mutable) {
          props.defaultChecked = self.props.defaultValue !== undefined && self.props.defaultValue.indexOf(option.key) > -1;
          props.onChange = self.props.handleChange;
        }

        if (_this9.props.read_only) {
          props.disabled = "disabled";
        }

        return /*#__PURE__*/_react["default"].createElement("div", {
          className: classNames,
          key: this_key
        }, /*#__PURE__*/_react["default"].createElement("input", (0, _extends2["default"])({
          id: "fid_".concat(this_key),
          className: "custom-control-input",
          ref: function ref(c) {
            if (c && self.props.mutable) {
              self.options["child_ref_".concat(option.key)] = c;
            }
          }
        }, props)), /*#__PURE__*/_react["default"].createElement("label", {
          className: "custom-control-label",
          htmlFor: "fid_".concat(this_key)
        }, option.text));
      })));
    }
  }]);
  return Checkboxes;
}(_react["default"].Component);

var RadioButtons = /*#__PURE__*/function (_React$Component13) {
  (0, _inherits2["default"])(RadioButtons, _React$Component13);

  var _super13 = _createSuper(RadioButtons);

  function RadioButtons(props) {
    var _this10;

    (0, _classCallCheck2["default"])(this, RadioButtons);
    _this10 = _super13.call(this, props);
    _this10.options = {};
    return _this10;
  }

  (0, _createClass2["default"])(RadioButtons, [{
    key: "render",
    value: function render() {
      var _this11 = this;

      var self = this;
      var classNames = "custom-control custom-radio ";

      if (this.props.data.inline) {
        classNames += " option-inline";
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], (0, _extends2["default"])({
        className: "form-label"
      }, this.props)), this.props.data.options.map(function (option) {
        var instancePrefix = self.props.instanceId ? "".concat(self.props.instanceId.replace(/:/g, ""), "_") : "";
        var this_key = "".concat(instancePrefix, "preview_").concat(option.key);
        var props = {};
        props.name = "".concat(instancePrefix).concat(self.props.data.field_name);
        props.type = "radio";
        props.value = option.value;

        if (self.props.mutable) {
          props.defaultChecked = self.props.defaultValue !== undefined && (self.props.defaultValue.indexOf(option.key) > -1 || self.props.defaultValue.indexOf(option.value) > -1);
          props.onChange = self.props.handleChange;
        }

        if (_this11.props.read_only) {
          props.disabled = "disabled";
        }

        return /*#__PURE__*/_react["default"].createElement("div", {
          className: classNames,
          key: this_key
        }, /*#__PURE__*/_react["default"].createElement("input", (0, _extends2["default"])({
          id: "fid_".concat(this_key),
          className: "custom-control-input ",
          ref: function ref(c) {
            if (c && self.props.mutable) {
              self.options["child_ref_".concat(option.key)] = c;
            }
          }
        }, props)), /*#__PURE__*/_react["default"].createElement("label", {
          className: "custom-control-label",
          htmlFor: "fid_".concat(this_key)
        }, option.text));
      })));
    }
  }]);
  return RadioButtons;
}(_react["default"].Component);

var Image = /*#__PURE__*/function (_React$Component14) {
  (0, _inherits2["default"])(Image, _React$Component14);

  var _super14 = _createSuper(Image);

  function Image() {
    (0, _classCallCheck2["default"])(this, Image);
    return _super14.apply(this, arguments);
  }

  (0, _createClass2["default"])(Image, [{
    key: "render",
    value: function render() {
      var style = this.props.data.center ? {
        textAlign: "center"
      } : null;
      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread(_objectSpread({}, this.props.style), {}, {
          style: style
        }),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), this.props.data.src && /*#__PURE__*/_react["default"].createElement("img", {
        src: this.props.data.src,
        width: this.props.data.width,
        height: this.props.data.height
      }), !this.props.data.src && /*#__PURE__*/_react["default"].createElement("div", {
        className: "no-image"
      }, "No Image"));
    }
  }]);
  return Image;
}(_react["default"].Component);

var Rating = /*#__PURE__*/function (_React$Component15) {
  (0, _inherits2["default"])(Rating, _React$Component15);

  var _super15 = _createSuper(Rating);

  function Rating(props) {
    var _this12;

    (0, _classCallCheck2["default"])(this, Rating);
    _this12 = _super15.call(this, props);
    _this12.inputField = /*#__PURE__*/_react["default"].createRef();
    return _this12;
  }

  (0, _createClass2["default"])(Rating, [{
    key: "render",
    value: function render() {
      var props = {};
      props.name = this.props.data.field_name;
      props.ratingAmount = 5;

      if (this.props.mutable) {
        props.rating = this.props.defaultValue !== undefined ? parseFloat(this.props.defaultValue, 10) : 0;
        props.editing = true;
        props.disabled = this.props.read_only;
        props.ref = this.inputField;
        props.onChange = this.props.handleChange;
      }

      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement(_starRating["default"], props)));
    }
  }]);
  return Rating;
}(_react["default"].Component);

var HyperLink = /*#__PURE__*/function (_React$Component16) {
  (0, _inherits2["default"])(HyperLink, _React$Component16);

  var _super16 = _createSuper(HyperLink);

  function HyperLink() {
    (0, _classCallCheck2["default"])(this, HyperLink);
    return _super16.apply(this, arguments);
  }

  (0, _createClass2["default"])(HyperLink, [{
    key: "render",
    value: function render() {
      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group hyperlink"
      }, /*#__PURE__*/_react["default"].createElement("a", {
        target: "_blank",
        href: this.props.data.href
      }, this.props.data.content)));
    }
  }]);
  return HyperLink;
}(_react["default"].Component);

var Download = /*#__PURE__*/function (_React$Component17) {
  (0, _inherits2["default"])(Download, _React$Component17);

  var _super17 = _createSuper(Download);

  function Download() {
    (0, _classCallCheck2["default"])(this, Download);
    return _super17.apply(this, arguments);
  }

  (0, _createClass2["default"])(Download, [{
    key: "render",
    value: function render() {
      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement("a", {
        href: "".concat(this.props.download_path, "?id=").concat(this.props.data.file_path)
      }, this.props.data.content)));
    }
  }]);
  return Download;
}(_react["default"].Component); // Saved Camera answers are PNG base64 with the data-URL prefix stripped (see
// _getItemValue in form.jsx); other image types keep their full data URL.


var toImageSrc = function toImageSrc(value) {
  if (typeof value !== "string" || value.length === 0) return null;
  return /^(data:|https?:)/i.test(value) ? value : "data:image/png;base64,".concat(value);
};

var Camera = /*#__PURE__*/function (_React$Component18) {
  (0, _inherits2["default"])(Camera, _React$Component18);

  var _super18 = _createSuper(Camera);

  function Camera(props) {
    var _this13;

    (0, _classCallCheck2["default"])(this, Camera);
    _this13 = _super18.call(this, props);
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this13), "displayImage", function (e) {
      var self = (0, _assertThisInitialized2["default"])(_this13);
      var target = e.target;
      var file;
      var reader;

      if (target.files && target.files.length) {
        file = target.files[0]; // eslint-disable-next-line no-undef

        reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onloadend = function () {
          self.setState({
            img: reader.result
          }, self.notifyChange);
        };
      }
    });
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this13), "clearImage", function () {
      _this13.setState({
        img: null
      }, _this13.notifyChange);
    });
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this13), "notifyChange", function () {
      if (!_this13.props.handleChange) return;

      _this13.props.handleChange({
        target: {
          name: _this13.props.data.field_name,
          value: _this13.state.img || ""
        }
      });
    });
    _this13.state = {
      img: toImageSrc(props.defaultValue)
    };
    return _this13;
  }

  (0, _createClass2["default"])(Camera, [{
    key: "render",
    value: function render() {
      var imageStyle = {
        objectFit: "scale-down",
        objectPosition: this.props.data.center ? "center" : "left"
      };
      var baseClasses = "SortableItem rfb-item";
      var name = this.props.data.field_name;
      var fileInputStyle = this.state.img ? {
        display: "none"
      } : null;

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      var sourceDataURL = toImageSrc(this.props.defaultValue);
      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), this.props.read_only === true && this.props.defaultValue && this.props.defaultValue.length > 0 ? /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("img", {
        style: imageStyle,
        src: sourceDataURL,
        width: this.props.data.width < window.innerWidth ? this.props.data.width : 0.9 * window.innerWidth,
        height: this.props.data.height || "auto"
      })) : /*#__PURE__*/_react["default"].createElement("div", {
        className: "image-upload-container"
      }, /*#__PURE__*/_react["default"].createElement("div", {
        style: fileInputStyle
      }, /*#__PURE__*/_react["default"].createElement("input", {
        name: name,
        type: "file",
        accept: "image/*",
        capture: "camera",
        className: "image-upload",
        onChange: this.displayImage
      }), /*#__PURE__*/_react["default"].createElement("div", {
        className: "image-upload-control"
      }, /*#__PURE__*/_react["default"].createElement("div", {
        className: "btn btn-default"
      }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
        icon: "camera"
      }), " Upload Photo"), /*#__PURE__*/_react["default"].createElement("p", null, "Select an image from your computer or device."))), this.state.img && /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("img", {
        src: this.state.img,
        height: "100",
        className: "image-upload-preview"
      }), /*#__PURE__*/_react["default"].createElement("br", null), /*#__PURE__*/_react["default"].createElement("div", {
        className: "btn btn-image-clear",
        onClick: this.clearImage
      }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
        icon: "close"
      }), " Clear Photo")))));
    }
  }]);
  return Camera;
}(_react["default"].Component);

var isStoredFile = function isStoredFile(value) {
  return !!value && (0, _typeof2["default"])(value) === "object" && typeof value.handle === "string";
};

var fileSizeLabel = function fileSizeLabel(size) {
  return size > 1024 * 1024 ? "".concat(Math.ceil(size / (1024 * 1024)), " mb") : "".concat(Math.ceil(size / 1024), " kb");
};

var FileUpload = /*#__PURE__*/function (_React$Component19) {
  (0, _inherits2["default"])(FileUpload, _React$Component19);

  var _super19 = _createSuper(FileUpload);

  function FileUpload(props) {
    var _this14;

    (0, _classCallCheck2["default"])(this, FileUpload);
    _this14 = _super19.call(this, props);
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this14), "notifyChange", function () {
      if (_this14.props.handleChange) {
        _this14.props.handleChange({
          target: {
            name: _this14.props.data.field_name
          }
        });
      }
    });
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this14), "displayFileUpload", /*#__PURE__*/function () {
      var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(e) {
        var target, file, _getFileHandlers, upload, stored;

        return _regenerator["default"].wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                target = e.target;
                file = target.files && target.files[0];
                target.value = "";

                if (file) {
                  _context.next = 5;
                  break;
                }

                return _context.abrupt("return");

              case 5:
                _getFileHandlers = (0, _fileHandlers.getFileHandlers)(), upload = _getFileHandlers.upload;

                if (upload) {
                  _context.next = 9;
                  break;
                }

                _this14.setState({
                  fileUpload: file,
                  error: null
                });

                return _context.abrupt("return");

              case 9:
                _this14.setState({
                  fileUpload: null,
                  uploading: true,
                  error: null
                });

                _context.prev = 10;
                _context.next = 13;
                return upload(file);

              case 13:
                stored = _context.sent;

                if (!(!stored || !stored.handle)) {
                  _context.next = 16;
                  break;
                }

                throw new Error("No handle");

              case 16:
                if (!_this14.unmounted) {
                  _context.next = 18;
                  break;
                }

                return _context.abrupt("return");

              case 18:
                _this14.setState({
                  uploading: false,
                  fileUpload: {
                    handle: stored.handle,
                    name: stored.filename || file.name,
                    mimetype: stored.mimetype || file.type,
                    size: stored.size || file.size
                  }
                }, _this14.notifyChange);

                _context.next = 26;
                break;

              case 21:
                _context.prev = 21;
                _context.t0 = _context["catch"](10);

                if (!_this14.unmounted) {
                  _context.next = 25;
                  break;
                }

                return _context.abrupt("return");

              case 25:
                _this14.setState({
                  uploading: false,
                  error: _context.t0 && _context.t0.userMessage || "Couldn't upload the file. Please try again."
                });

              case 26:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[10, 21]]);
      }));

      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this14), "clearFileUpload", function () {
      _this14.setState({
        fileUpload: null,
        error: null
      }, _this14.notifyChange);
    });
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this14), "saveFile", /*#__PURE__*/function () {
      var _ref2 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(e) {
        var sourceUrl, response, dispositionHeader, resBlob, blob, fileName, _fileName;

        return _regenerator["default"].wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                e.preventDefault();
                sourceUrl = _this14.props.defaultValue;
                _context2.next = 4;
                return (0, _isomorphicFetch["default"])(sourceUrl, {
                  method: "GET",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json; charset=utf-8"
                  },
                  responseType: "blob"
                });

              case 4:
                response = _context2.sent;
                dispositionHeader = response.headers.get("Content-Disposition");
                _context2.next = 8;
                return response.blob();

              case 8:
                resBlob = _context2.sent;
                // eslint-disable-next-line no-undef
                blob = new Blob([resBlob], {
                  type: _this14.props.data.fileType || response.headers.get("Content-Type")
                });

                if (dispositionHeader && dispositionHeader.indexOf(";filename=") > -1) {
                  fileName = dispositionHeader.split(";filename=")[1];
                  (0, _fileSaver.saveAs)(blob, fileName);
                } else {
                  _fileName = sourceUrl.substring(sourceUrl.lastIndexOf("/") + 1);
                  (0, _fileSaver.saveAs)(response.url, _fileName);
                }

              case 11:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2);
      }));

      return function (_x2) {
        return _ref2.apply(this, arguments);
      };
    }());
    _this14.state = {
      fileUpload: isStoredFile(props.defaultValue) ? props.defaultValue : null,
      uploading: false,
      error: null
    };
    return _this14;
  }

  (0, _createClass2["default"])(FileUpload, [{
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this.unmounted = true;
    }
  }, {
    key: "renderFileLink",
    value: function renderFileLink(file) {
      var _getFileHandlers2 = (0, _fileHandlers.getFileHandlers)(),
          fileUrl = _getFileHandlers2.fileUrl;

      var href = isStoredFile(file) && fileUrl ? fileUrl(file) : null;
      if (!href) return null;
      return /*#__PURE__*/_react["default"].createElement("a", {
        className: "btn btn-default",
        href: href,
        target: "_blank",
        rel: "noopener noreferrer"
      }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
        icon: "download"
      }), " Open file");
    }
  }, {
    key: "render",
    value: function render() {
      var baseClasses = "SortableItem rfb-item";
      var name = this.props.data.field_name;
      var _this$state = this.state,
          fileUpload = _this$state.fileUpload,
          uploading = _this$state.uploading,
          error = _this$state.error;
      var hideInput = fileUpload || uploading;
      var fileInputStyle = hideInput ? {
        display: "none"
      } : null;

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      var isLegacyUrl = typeof this.props.defaultValue === "string" && this.props.defaultValue.length > 0;
      var body;

      if (this.props.read_only === true && isLegacyUrl) {
        body = /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("button", {
          className: "btn btn-default",
          onClick: this.saveFile
        }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
          icon: "download"
        }), " Download File"));
      } else if (this.props.read_only === true) {
        body = isStoredFile(fileUpload) ? /*#__PURE__*/_react["default"].createElement("div", {
          className: "file-upload-preview"
        }, /*#__PURE__*/_react["default"].createElement("div", {
          style: {
            marginBottom: "5px"
          }
        }, "Name: ".concat(fileUpload.name)), this.renderFileLink(fileUpload)) : /*#__PURE__*/_react["default"].createElement("p", null, "No file uploaded.");
      } else {
        body = /*#__PURE__*/_react["default"].createElement("div", {
          className: "image-upload-container"
        }, /*#__PURE__*/_react["default"].createElement("div", {
          style: fileInputStyle
        }, /*#__PURE__*/_react["default"].createElement("input", {
          name: name,
          type: "file",
          accept: this.props.data.fileType || "*",
          className: "image-upload",
          onChange: this.displayFileUpload
        }), /*#__PURE__*/_react["default"].createElement("div", {
          className: "image-upload-control"
        }, /*#__PURE__*/_react["default"].createElement("div", {
          className: "btn btn-default"
        }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
          icon: "file-attach"
        }), " Upload File"), /*#__PURE__*/_react["default"].createElement("p", null, "Select a file from your computer or device."))), uploading && /*#__PURE__*/_react["default"].createElement("p", {
          className: "file-upload-status"
        }, "Uploading..."), error && /*#__PURE__*/_react["default"].createElement("p", {
          className: "file-upload-error"
        }, error), fileUpload && /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("div", {
          className: "file-upload-preview"
        }, /*#__PURE__*/_react["default"].createElement("div", {
          style: {
            display: "inline-block",
            marginRight: "5px"
          }
        }, "Name: ".concat(fileUpload.name)), fileUpload.size > 0 && /*#__PURE__*/_react["default"].createElement("div", {
          style: {
            display: "inline-block",
            marginLeft: "5px"
          }
        }, "Size:  ".concat(fileSizeLabel(fileUpload.size)))), /*#__PURE__*/_react["default"].createElement("br", null), this.renderFileLink(fileUpload), /*#__PURE__*/_react["default"].createElement("div", {
          className: "btn btn-file-upload-clear",
          onClick: this.clearFileUpload
        }, /*#__PURE__*/_react["default"].createElement(_Icon["default"], {
          icon: "close"
        }), " Clear File")));
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), body));
    }
  }]);
  return FileUpload;
}(_react["default"].Component);

var MAX_RANGE_MARKS = 11;

var rangeMarks = function rangeMarks(data) {
  var min = parseInt(data.min_value, 10);
  var max = parseInt(data.max_value, 10);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return [];
  var parsedStep = parseInt(data.step, 10);
  var increment = parsedStep > 0 ? parsedStep : 1;
  var intervals = (max - min) / increment;
  var marksLineUpWithTrack = Number.isInteger(intervals);
  if (!marksLineUpWithTrack || intervals >= MAX_RANGE_MARKS) return [min, max];
  return Array.from({
    length: intervals + 1
  }, function (_, idx) {
    return min + idx * increment;
  });
};

var Range = /*#__PURE__*/function (_React$Component20) {
  (0, _inherits2["default"])(Range, _React$Component20);

  var _super20 = _createSuper(Range);

  function Range(_props) {
    var _this15;

    (0, _classCallCheck2["default"])(this, Range);
    _this15 = _super20.call(this, _props);
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this15), "changeValue", function (e) {
      var target = e.target;

      _this15.setState({
        value: target.value
      }, _this15.notifyChange);
    });
    (0, _defineProperty2["default"])((0, _assertThisInitialized2["default"])(_this15), "notifyChange", function () {
      var _assertThisInitialize = (0, _assertThisInitialized2["default"])(_this15),
          props = _assertThisInitialize.props;

      if (!props.mutable || props.read_only || !props.handleChange) return;
      props.handleChange({
        target: {
          name: props.data.field_name,
          value: _this15.state.value
        }
      });
    });
    _this15.inputField = /*#__PURE__*/_react["default"].createRef();
    _this15.state = {
      value: _props.defaultValue !== undefined ? parseInt(_props.defaultValue, 10) : parseInt(_props.data.default_value, 10)
    };
    return _this15;
  }

  (0, _createClass2["default"])(Range, [{
    key: "render",
    value: function render() {
      var props = {};
      var name = this.props.data.field_name;
      props.type = "range";
      props.list = "tickmarks_".concat(name);
      props.min = this.props.data.min_value;
      props.max = this.props.data.max_value;
      props.step = this.props.data.step;
      props.value = this.state.value;
      props.change = this.changeValue;

      if (this.props.read_only) {
        props.disabled = "disabled";
      }

      if (this.props.mutable) {
        props.ref = this.inputField;
      }

      var datalist = rangeMarks(this.props.data);
      var oneBig = 100 / (datalist.length - 1);

      var _datalist = datalist.map(function (d, idx) {
        return /*#__PURE__*/_react["default"].createElement("option", {
          key: "".concat(props.list, "_").concat(idx)
        }, d);
      });

      var visible_marks = datalist.map(function (d, idx) {
        var option_props = {};
        var w = oneBig;

        if (idx === 0 || idx === datalist.length - 1) {
          w = oneBig / 2;
        }

        option_props.key = "".concat(props.list, "_label_").concat(idx);
        option_props.style = {
          width: "".concat(w, "%")
        };

        if (idx === datalist.length - 1) {
          option_props.style = {
            width: "".concat(w, "%"),
            textAlign: "right"
          };
        }

        return /*#__PURE__*/_react["default"].createElement("span", option_props, d);
      });
      var baseClasses = "SortableItem rfb-item";

      if (this.props.data.pageBreakBefore) {
        baseClasses += " alwaysbreak";
      }

      return /*#__PURE__*/_react["default"].createElement("div", {
        style: _objectSpread({}, this.props.style),
        className: baseClasses
      }, /*#__PURE__*/_react["default"].createElement(_componentHeader["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "form-group"
      }, /*#__PURE__*/_react["default"].createElement(_componentLabel["default"], this.props), /*#__PURE__*/_react["default"].createElement("div", {
        className: "range"
      }, /*#__PURE__*/_react["default"].createElement("div", {
        className: "clearfix"
      }, /*#__PURE__*/_react["default"].createElement("span", {
        className: "float-left"
      }, this.props.data.min_label), /*#__PURE__*/_react["default"].createElement("span", {
        className: "float-right"
      }, this.props.data.max_label)), /*#__PURE__*/_react["default"].createElement(_reactBootstrapSlider["default"], props)), /*#__PURE__*/_react["default"].createElement("div", {
        className: "visible_marks"
      }, visible_marks), /*#__PURE__*/_react["default"].createElement("input", {
        name: name,
        value: this.state.value,
        type: "hidden"
      }), /*#__PURE__*/_react["default"].createElement("datalist", {
        id: props.list
      }, _datalist)));
    }
  }]);
  return Range;
}(_react["default"].Component);

FormElements.Header = Header;
FormElements.Paragraph = Paragraph;
FormElements.Label = Label;
FormElements.LineBreak = LineBreak;
FormElements.TextInput = TextInput;
FormElements.EmailInput = EmailInput;
FormElements.NumberInput = NumberInput;
FormElements.TextArea = TextArea;
FormElements.Dropdown = Dropdown;
FormElements.Signature = Signature;
FormElements.Checkboxes = Checkboxes;
FormElements.DatePicker = _datePicker["default"];
FormElements.RadioButtons = RadioButtons;
FormElements.Image = Image;
FormElements.Rating = Rating;
FormElements.Tags = Tags;
FormElements.HyperLink = HyperLink;
FormElements.Download = Download;
FormElements.Camera = Camera;
FormElements.FileUpload = FileUpload;
FormElements.Range = Range;
var _default = FormElements;
exports["default"] = _default;