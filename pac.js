// PAC file: proxy with fallback to DIRECT
function FindProxyForURL(url, host) {
    // Use a valid IP or hostname string
    var proxy = "PROXY 192.168.100.32:9094";
    return proxy;
  }