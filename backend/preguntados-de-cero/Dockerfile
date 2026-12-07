# STAGE 1: build

FROM gradle:jdk21-ubi AS builder
WORKDIR /preguntados-de-cero
COPY gradlew settings.gradle* build.gradle* gradle.properties* ./
COPY gradle gradle
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon
COPY src src
RUN ./gradlew bootJar -x test --no-daemon


# STAGE 2: runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /preguntados-de-cero
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /preguntados-de-cero/build/libs/*.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]