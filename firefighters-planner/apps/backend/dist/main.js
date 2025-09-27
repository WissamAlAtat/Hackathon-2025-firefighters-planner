"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: ["http://localhost:3000", "http://localhost:5173"],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle("🚒 Firefighters Planner API")
        .setDescription(`
      ## Firefighter Duty Scheduling API
      
      ### Features:
      - 🔐 JWT Authentication
      - 👥 Firefighter Management (CRUD operations)
      - 📅 Shift Planning and Scheduling
      - ⏰ Availability Management
      - 🤖 Automatic Schedule Generation
      
      ### User Roles:
      - **admin** - Full access to all features
      - **volunteer** - View personal shifts and manage availability
      
      ### Authentication:
      Use JWT token in Authorization header: \`Bearer <token>\`
    `)
        .setVersion("1.0.0")
        .addTag("Authentication", "User authentication endpoints")
        .addTag("Firefighters", "Firefighter management")
        .addTag("Schedules", "Shift planning and scheduling")
        .addTag("Availability", "Availability management")
        .addBearerAuth({
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter JWT token",
        in: "header",
    }, "JWT-auth")
        .addServer("http://localhost:3001", "Development server")
        .setContact("Firefighters Planner Team", "https://github.com/firefighters-planner", "team@firefighters-planner.com")
        .setLicense("MIT", "https://opensource.org/licenses/MIT")
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup("api", app, document, {
        customSiteTitle: "🚒 Firefighters Planner API",
        customfavIcon: "https://avatars.githubusercontent.com/u/1?v=4",
        customJs: [
            "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-bundle.min.js",
            "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.js",
        ],
        customCssUrl: [
            "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui.min.css",
        ],
        swaggerOptions: {
            persistAuthorization: true,
            displayRequestDuration: true,
            filter: true,
            showExtensions: true,
            showCommonExtensions: true,
        },
    });
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`🚒 Firefighters Planner API running on port ${port}`);
    console.log(`📚 Swagger docs available at http://localhost:${port}/api`);
    console.log(`🔗 API Base URL: http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map