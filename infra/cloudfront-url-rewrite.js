// CloudFront Function (viewer-request, cloudfront-js-2.0).
// The static export writes /projects as projects.html. With an S3 REST origin
// (via OAC) CloudFront must map extensionless paths to the .html file.
// www.* is 301'd to the apex (query strings are dropped; fine for a static site).
// Pair with custom error responses: 403 and 404 -> /404.html, response code 404.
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
    request.uri = uri + ".html";
  }
  return request;
}
