// Renders a CV page to an A4 PDF with WebKit (the Safari engine) and prints the page count.
// Usage, from the Portfolio folder: swift cv/html2pdf.swift cv/cv-en.html cv/cv-en.pdf
import AppKit
import WebKit
import PDFKit

let args = CommandLine.arguments
guard args.count == 3 else { print("usage: html2pdf in.html out.pdf"); exit(2) }
let input = URL(fileURLWithPath: args[1])
let output = URL(fileURLWithPath: args[2])

class Renderer: NSObject, WKNavigationDelegate {
    let web: WKWebView
    let window: NSWindow
    init(_ size: NSRect) {
        web = WKWebView(frame: size)
        window = NSWindow(contentRect: size, styleMask: [.borderless], backing: .buffered, defer: false)
        super.init()
        window.contentView = web
        web.navigationDelegate = self
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // let fonts and layout settle
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { self.printPDF() }
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        print("load error: \(error)"); exit(1)
    }
    func printPDF() {
        let info = NSPrintInfo()
        info.paperSize = NSSize(width: 595.28, height: 841.89) // A4 in points
        info.topMargin = 0; info.bottomMargin = 0; info.leftMargin = 0; info.rightMargin = 0
        info.horizontalPagination = .fit
        info.verticalPagination = .automatic
        info.jobDisposition = .save
        info.dictionary()[NSPrintInfo.AttributeKey.jobSavingURL] = output
        let op = web.printOperation(with: info)
        op.showsPrintPanel = false
        op.showsProgressPanel = false
        op.view?.frame = web.bounds
        op.runModal(for: window, delegate: self, didRun: #selector(done(_:success:contextInfo:)), contextInfo: nil)
    }
    @objc func done(_ op: NSPrintOperation, success: Bool, contextInfo: UnsafeMutableRawPointer?) {
        if let doc = PDFDocument(url: output) {
            print("\(output.lastPathComponent): \(doc.pageCount) page(s)")
        } else {
            print("no PDF written (success=\(success))")
        }
        exit(0)
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let r = Renderer(NSRect(x: 0, y: 0, width: 794, height: 1123))
r.web.loadFileURL(input, allowingReadAccessTo: input.deletingLastPathComponent())
DispatchQueue.main.asyncAfter(deadline: .now() + 20) { print("timeout"); exit(1) }
app.run()
