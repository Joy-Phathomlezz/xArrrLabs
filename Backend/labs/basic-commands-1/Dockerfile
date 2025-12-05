FROM ubuntu:22.04

RUN apt-get update && apt-get install -y \
    bash \
    coreutils \
    vim \
    nano \
    curl \
    wget \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

RUN echo "Welcome to Basic Commands Lab!" > welcome.txt && \
    echo "Complete the challenges to learn Linux commands!" >> welcome.txt && \
    echo "Use 'cat welcome.txt' to read this message again." >> welcome.txt

RUN echo "#!/bin/bash" > /usr/local/bin/lab-info && \
    echo "echo '=== Lab Information ==='" >> /usr/local/bin/lab-info && \
    echo "echo 'Lab: Basic Commands 1'" >> /usr/local/bin/lab-info && \
    echo "echo 'Session: $SESSION_ID'" >> /usr/local/bin/lab-info && \
    chmod +x /usr/local/bin/lab-info

CMD ["/bin/bash"]
