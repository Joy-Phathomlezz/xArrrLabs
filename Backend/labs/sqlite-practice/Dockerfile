FROM alpine:3.20

RUN apk add --no-cache \
    bash \
    coreutils \
    sqlite \
    curl \
    wget \
    nano \
    vim

WORKDIR /workspace

RUN echo "Welcome to SQLite Practice Lab!" > welcome.txt && \
    echo "Use the 'sqlite3' command to create and query databases." >> welcome.txt && \
    echo "Example: sqlite3 lab.db" >> welcome.txt

RUN echo "#!/bin/sh" > /usr/local/bin/lab-info && \
    echo "echo '=== Lab Information ==='" >> /usr/local/bin/lab-info && \
    echo "echo 'Lab: SQLite Practice'" >> /usr/local/bin/lab-info && \
    echo "echo 'Session: $SESSION_ID'" >> /usr/local/bin/lab-info && \
    chmod +x /usr/local/bin/lab-info

CMD ["/bin/bash"]
