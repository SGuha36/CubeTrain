# CubeTrain

CubeTrain is an app that is intended to be an almost fully customizable app for speedcubers, with everything necessary to speedcubing, from algorithms, to a timer, and more. CubeTrain is intended to solve a problem of cubers learning algorithms by envisioning the moves, not the algorithms, which is a bad habit. For example, the sune algorithm. Most learners of the algorithm probably learn the algorithm by constantly repeating to themselves "R U R' U R U2 R'," which is not good for learning the algorithms. If instead, they learn to envision the DFR pair going around the cube, it is much easier to learn the algorithm.

I am personally building CubeTrain as a project that I enjoy developing, connecting development to my interest of speedcubing. I also envision the finished version of CubeTrain to be my ideal cubing app.

The app is currently in extremely early development, and I hope that, unlike my other projects, I can continue to develop this app without getting burnt out.

# INSTRUCTIONS TO RUN

# Method 1 - Github Pages
For latest version on the main branch, the easiest way to compile is to go to <a href="https://sguha36.github.io/CubeTrain">this link.</a>

# Method 2 - Python
To view source code, or run a different branch, first clone this repository using 
```
git clone https://github.com/SGuha36/CubeTrain.git
cd CubeTrain
```

Then run

```
python -m http.server 6250
```
or if on MacOS or Linux based operating systems
```
python3 -m http.server 6250
```
and go to <a href="https://localhost:6250">this link.</a>
<i>Note: This requires prior installation of Python 3.0 or a later version.</i>

# Method 3 - Node.js

Just like in method 2, first run
```
git clone https://github.com/SGuha36/CubeTrain.git
cd CubeTrain
```

Then for Windows
```
winget install OpenJS.NodeJS.LTS
```

Or if on MacOS/Linux
```
curl -o- https://githubusercontent.com | bash
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm install --lts
```

Then run
```
npm install
```

And finally, run
```
npm run dev
```

*(Note: I recommend method 1 or 2, because method 3 unnessecarily eats up RAM)*