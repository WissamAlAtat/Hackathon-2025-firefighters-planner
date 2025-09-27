"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirefightersModule = void 0;
const common_1 = require("@nestjs/common");
const firefighters_service_1 = require("./firefighters.service");
const firefighters_controller_1 = require("./firefighters.controller");
const mock_data_service_1 = require("../data/mock-data.service");
let FirefightersModule = class FirefightersModule {
};
exports.FirefightersModule = FirefightersModule;
exports.FirefightersModule = FirefightersModule = __decorate([
    (0, common_1.Module)({
        controllers: [firefighters_controller_1.FirefightersController],
        providers: [firefighters_service_1.FirefightersService, mock_data_service_1.MockDataService],
        exports: [firefighters_service_1.FirefightersService],
    })
], FirefightersModule);
//# sourceMappingURL=firefighters.module.js.map