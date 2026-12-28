# The demo in docs, recorded with https://github.com/gotoel/demoshot
#   demoshot --out docs docs/demo/scenes.sh      (needs firefox)
screen=1280x720
cursor=1
formats=gif,mp4
quality=100

setup() {
  sed 's/<html lang="en"/& data-theme="dark"/; s/system-ui/Inter, &/; s/<style>/&html{scrollbar-width:none}/' ../../index.html > "$HOME/index.html"
  cp data.js "$HOME/"
  browser "file://$HOME/index.html"
  settle
}

scene_demo() {
  move 90 560
  glide 6 600 0.3               # at the left edge; moving first makes the pointer show
  record demo
  sleep 0.7
  glide 632 326 0.6            # down the column: each file lights up its wires
  pointer_arc=0 pointer_overshoot=0 glide 628 616 1.5
  glide 1096 342 0.8 && click  # one program, traced back to flake.nix
  sleep 1.3
  glide 446 188 0.8 && click   # one PC, and everything it is made of
  sleep 1.6
  click                        # let go, and leave the way it came
  pointer_arc=0.3 glide 6 600 0.6
  sleep 0.7
  stop
}
