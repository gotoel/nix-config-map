# The demo in docs, recorded with https://github.com/gotoel/demoshot
#   demoshot --out docs docs/demo/scenes.sh      (needs firefox)
screen=1280x720
cursor=1
formats=gif,mp4
width=1280

setup() {
  sed 's/<html lang="en"/& data-theme="dark"/; s/system-ui/Inter, &/; s/<style>/&html{scrollbar-width:none}/' ../../index.html > "$HOME/index.html"
  cp data.js "$HOME/"
  browser "file://$HOME/index.html"
  settle
}

scene_demo() {
  move 1190 600
  record demo
  sleep 0.7
  glide 632 326 0.6           # down the column: each file lights up its wires
  pointer_arc=0 pointer_overshoot=0 glide 628 616 1.5
  glide 446 188 0.7 && click  # one PC, and everything it is made of
  sleep 1.3
  glide 1096 342 0.8 && click # one program, traced back to flake.nix
  sleep 1.5
  click                       # let go, and end where it began
  glide 1190 600 0.6
  sleep 0.7
  stop
}
