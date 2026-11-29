# Build stage: compile a static binary.
FROM golang:1.27-alpine AS build
WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /server .

# Run stage: a small image that runs as a non-root user.
FROM alpine:3.24
RUN adduser -D -H app
USER app
COPY --from=build /server /server
ENV PORT=8080
EXPOSE 8080
CMD ["/server"]
