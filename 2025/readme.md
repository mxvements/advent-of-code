+ build the docker image `docker build -t aoc .`
    + `docker build` → tells Docker to build an image.
    + `-t aoc` → tags the resulting image with the name aoc (so you can refer to it easily later).
    + `.` → uses the current directory as the build context, which includes your Dockerfile, package.json, tsconfig.json, and source code.
+ `docker run -dit --name aoc_dev -v "$PWD:/app" -v /app/node_modules aoc bash`
    + `docker run` → creates a new container from an image.
    + `-d` → runs the container in detached mode (in the background).
    + `-i` → keeps the container interactive, allowing you to attach to it later.
    + `-t` → allocates a pseudo-TTY (terminal).
    + `--name aoc_dev` → gives the container a name (aoc_dev) for easy reference.
    + `-v /app/node_modules` → creates an anonymous volume for /app/node_modules inside the container, preventing your host folder from overwriting the container’s node_modules.
    + `aoc` → the image to use.
    + `bash` → command to run inside the container (opens a shell).
+ `docker exec -it aoc_dev bash`
docker exec → run a command inside a running container.
    + `-i` → interactive mode (keeps stdin open).
    + `-t` → allocate a terminal.
    + `aoc_dev` → the name of the running container.
    + `bash` → the command to run (opens a shell).
+ inside the docker shell, run scripts: `npm run d01`
