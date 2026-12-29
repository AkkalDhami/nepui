;(function () {
  "use strict"

  var WRAPPER = ".np-hover-card, [data-np-hover-card]"
  var TRIGGER =
    ":scope > .np-hover-card-trigger, :scope > [data-np-hover-card-trigger]"
  var CONTENT =
    ":scope > .np-hover-card-content, :scope > [data-np-hover-card-content]"
  var uid = 0

  var hasPopover = "popover" in HTMLElement.prototype
  var hasInterest = "interestForElement" in HTMLElement.prototype
  var hasAnchor =
    typeof CSS !== "undefined" &&
    CSS.supports("position-area", "block-end") &&
    CSS.supports("anchor-name", "--np")

  function enhance(root) {
    if (!root || root.nodeType !== 1) return

    var wrappers = root.matches(WRAPPER) ? [root] : []
    wrappers = wrappers.concat(
      Array.prototype.slice.call(root.querySelectorAll(WRAPPER))
    )

    wrappers.forEach(function (wrapper) {
      if (wrapper.__npHoverCard) return

      var trigger = wrapper.querySelector(TRIGGER)
      var content = wrapper.querySelector(CONTENT)
      if (!trigger || !content) return

      wrapper.__npHoverCard = true

      if (!content.id) content.id = "np-hover-card-" + ++uid
      if (!content.hasAttribute("role")) content.setAttribute("role", "tooltip")
      if (!trigger.hasAttribute("aria-describedby")) {
        trigger.setAttribute("aria-describedby", content.id)
      }

      if (hasAnchor) {
        var anchorName = "--np-hover-card-" + ++uid
        trigger.style.setProperty("anchor-name", anchorName)
        content.style.setProperty("--np-hover-card-anchor", anchorName)
        wrapper.setAttribute("data-np-hover-card-anchored", "")
      }

      if (hasAnchor && hasPopover && hasInterest) {
        content.setAttribute("popover", "hint")
        trigger.setAttribute("interestfor", content.id)
        wrapper.setAttribute("data-np-hover-card-native", "")
      }
    })
  }

  enhance(document)
  window.npHoverCards = enhance

  if ("MutationObserver" in window) {
    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          enhance(node)
        })
      })
    })
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    })
  }
})()
