// CloudFront Function (viewer-request, cloudfront-js-2.0).
// The static export writes /projects as projects.html. With an S3 REST origin
// (via OAC) CloudFront must map extensionless paths to the .html file.
// www.* is 301'd to the apex (query strings are dropped; fine for a static site).
// Unknown extensionless paths (typos, old URLs) are 302'd to the homepage.
// Add new top-level pages to ROUTES. Paths with a file extension are never
// redirected, so missing assets still fall through to the custom error
// responses: 403 and 404 -> /404.html, response code 404.
var ROUTES = ["/projects", "/blog", "/contact", "/a-boy-named-ethan"];

function handler(event) {
  var request = event.request;
  var host = request.headers.host && request.headers.host.value;
  if (host && host.indexOf("www.") === 0) {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: "https://" + host.slice(4) + request.uri },
      },
    };
  }
  var uri = request.uri;
  if (uri.endsWith("/")) {
    uri = uri.slice(0, -1);
  }
  if (uri === "") {
    request.uri = "/index.html";
  } else if (uri.lastIndexOf(".") < uri.lastIndexOf("/")) {
    if (ROUTES.indexOf(uri) === -1) {
      return {
        statusCode: 302,
        statusDescription: "Found",
        headers: { location: { value: "https://" + host + "/" } },
      };
    }
    request.uri = uri + ".html";
  }
  return request;
}
